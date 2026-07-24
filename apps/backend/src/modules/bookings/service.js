const ONE_DAY_MS = 24 * 60 * 60 * 1000

export const calculateNights = (checkIn, checkOut) => {
  const start = new Date(checkIn)
  const end = new Date(checkOut)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
    return 0
  }

  return Math.ceil((end - start) / ONE_DAY_MS)
}
