
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp
} from 'firebase/firestore'


import { db } from '../firebase.js'

const list = (s) =>
  s.docs.map((d) => ({ id: d.id, ...d.data() }))

// Listen to all vendors

export function subscribeToVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', true)
  )

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (s) => {
      onData(list(s), {
        fromCache: s.metadata.fromCache,
      })
    },
    onError
  )
}


// Listen to one vendor
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) =>
      onData(
        snap.exists()
          ? { id: snap.id, ...snap.data() }
          : null
      ),
    onError
  )
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid)
  )

  return onSnapshot(
    q,
    (s) => onData(list(s)[0] ?? null),
    onError
  )
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', false)
  )

  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function applyAsVendor(user, {
  name,
  location,
  openHours
}) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp()
  })
}

export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(
    doc(db, 'vendors', vendor.id),
    { approved: true }
  )

  batch.update(
    doc(db, 'users', vendor.ownerUid),
    { role: 'vendor' }
  )

  await batch.commit()
}

// TODO 1: Listen to a vendor's menu
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    { includeMetadataChanges: true },
    (snapshot) => {
      const items = snapshot.docs.map((d) => {
        const item = d.data()

        return {
          id: d.id,
          vendorId,
          ...item,
          special: item.special ?? item.dailySpecial ?? false,
        }
      })

      onData(items, {
        fromCache: snapshot.metadata.fromCache,
      })
    },
    onError
  )
}

// Find the first approved vendor that has a Daily Special
export function findVendorWithSpecial(vendors, onResult, onError) {
  let index = 0
  let unsubscribeMenu = null

  function checkNextVendor() {
    if (index >= vendors.length) {
      onResult(null)
      return
    }

    const vendor = vendors[index++]

    unsubscribeMenu = subscribeToMenu(
      vendor.id,
      (menu) => {
        const special = menu.find(
          (item) =>
            item.special &&
            item.available &&
           (
      typeof item.specialEndsAt?.toMillis === 'function'
        ? item.specialEndsAt.toMillis()
        : new Date(item.specialEndsAt).getTime()
    ) > Date.now()
        )

        if (special) {
          unsubscribeMenu?.()
          onResult(vendor)
        } else {
          unsubscribeMenu?.()
          checkNextVendor()
        }
      },
      onError
    )
  }

  checkNextVendor()

  return () => unsubscribeMenu?.()
}

// Seed vendor and menu data into Firestore
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
  batch.set(doc(db, 'vendors', id), {
    ...vendor,
    approved: true,
    ownerUid: null
  })

  for (const { id: itemId, ...item } of menu) {
    batch.set(
      doc(db, 'vendors', id, 'menu', itemId),
      item
    )
  }
}

  await batch.commit()
}

export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(
    doc(db, 'vendors', vendorId),
    { isOpen }
  )

export async function addMenuItem(vendorId, item) {
  const ref = doc(
    collection(db, 'vendors', vendorId, 'menu')
  )

  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true
  })
}

export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available }
  )

export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId)
  )

  export const setMenuSpecial = (vendorId, itemId, special, specialEndsAt) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), {
    special,
    specialEndsAt: special ? specialEndsAt : null
  })

