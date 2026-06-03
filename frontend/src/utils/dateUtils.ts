export const getToday = () => new Date();

export const getCurrentYear = () => getToday().getFullYear();

export const getCurrentMonth = () => getToday().getMonth() + 1;


export const getLocalDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};


export const isFutureYear = (year: number): boolean => {
  const currentYear = getCurrentYear();
  return year > currentYear;
}

export const isFutureMonth = (month: number, year: number): boolean => {
  const currentYear = getCurrentYear();
  const currentMonth = getCurrentMonth();

  return (
    year > currentYear ||
    (year === currentYear && month > currentMonth)
  );
};

export const isFutureDate = (date: string): boolean => {
  const today = getToday()

  return date > getLocalDateString(today);
};