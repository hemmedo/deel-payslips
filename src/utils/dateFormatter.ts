





export function formatDate(
  dateString: string,
  options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  },
): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error formatting date:', error);
    return dateString;
  }
}







export function formatDateRange(fromDate: string, toDate: string): string {
  try {
    const from = new Date(fromDate);
    const to = new Date(toDate);

    const fromYear = from.getFullYear();
    const toYear = to.getFullYear();

    
    if (
      from.getMonth() === to.getMonth() &&
      from.getFullYear() === to.getFullYear()
    ) {
      const month = from.toLocaleDateString('en-US', { month: 'short' });
      const fromDay = from.getDate();
      const toDay = to.getDate();
      return `${month} ${fromDay} – ${toDay}, ${fromYear}`;
    }

    
    if (fromYear === toYear) {
      const fromFormatted = from.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
      });
      const toFormatted = to.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
      });
      return `${fromFormatted} – ${toFormatted}, ${fromYear}`;
    }

    
    const fromFormatted = from.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const toFormatted = to.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    return `${fromFormatted} – ${toFormatted}`;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error formatting date range:', error);
    return `${fromDate} – ${toDate}`;
  }
}






export function formatDateCompact(dateString: string): string {
  return formatDate(dateString, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
