export const calculateDaysBetween = (
  startDate: string | null,
  endDate: string | null,
): number | null => {
  if (!startDate || !endDate) {
    return null;
  }
  const start = new Date(startDate);
  const end = new Date(endDate);

  start.setUTCHours(0, 0, 0, 0);
  end.setUTCHours(0, 0, 0, 0);

  const diffTime = Math.abs(end.getTime() - start.getTime());
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
};

export const getOpenedExpiryDate = ({
  expiryDate,
  shelfLifeInDaysOpened,
  shelfLifeInDaysUnopened,
}: {
  expiryDate: Date;
  shelfLifeInDaysUnopened: number | null;
  shelfLifeInDaysOpened: number | null;
}) => {
  if (shelfLifeInDaysOpened === null || shelfLifeInDaysUnopened === null) {
    return;
  }

  const differenceInShelfLifeAfterOpening =
    shelfLifeInDaysUnopened - shelfLifeInDaysOpened;

  if (differenceInShelfLifeAfterOpening <= 0) {
    return;
  }

  const daysUntilExpiry = calculateDaysBetween(
    new Date().toISOString(),
    expiryDate.toISOString(),
  );

  if (daysUntilExpiry === null) {
    return;
  }

  const daysUntilOpenedExpiry =
    daysUntilExpiry - differenceInShelfLifeAfterOpening;

  return getRelativeDate(daysUntilOpenedExpiry);
};

const getRelativeDate = (daysOffset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);

  return date;
};
