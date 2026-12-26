
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Order statuses for vendor workflow
export const STATUSES = [
  'Received',
  'Preparing',
  'Ready',
  'Collected'
]

// One order per vendor in the cart, all in a single batch.
export function placeOrders(user, cart, details) {
  const byVendor = new Map()

  for (const line of cart) {
    const lines = byVendor.get(line.item.vendorId) ?? []
    byVendor.set(line.item.vendorId, [...lines, line])
  }

  const batch = writeBatch(db)

  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, 'orders'))

    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].item.vendorName,

      // B3: identify the vendor who owns this order
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,

      items: lines.map(({ item, qty }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
      })),

      total: lines.reduce(
        (sum, { item, qty }) => sum + item.price * qty,
        0,
      ),

      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }

return batch.commit()
}


export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(
    collection(db, 'orders'),
    where('studentUid', '==', uid),
  )

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
        hasPendingWrites: d.metadata.hasPendingWrites,
      }))

      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? Date.now()) -
          (a.createdAt?.toMillis?.() ?? Date.now()),
      )

      onData(orders, {
        fromCache: snapshot.metadata.fromCache,
        hasPendingWrites: snapshot.metadata.hasPendingWrites,
      })
    },
    onError,
  )
}


// B3: subscribe to orders belonging to a vendor
export function subscribeToVendorOrders(ownerUid, onData, onError) {
  const q = query(
    collection(db, 'orders'),
    where('vendorOwnerUid', '==', ownerUid),
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))

      onData(orders)
    },
    onError,
  )
}

// B3: update vendor order status
export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, 'orders', orderId), { status })

// Update student pickup time
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(
    doc(db, 'orders', orderId),
    { pickupTime },
  )
}

// Cancel student order
export function cancelOrder(orderId) {
  return deleteDoc(doc(db, 'orders', orderId))
}
