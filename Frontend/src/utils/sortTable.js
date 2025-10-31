export const sortData = (data, sort) => {
  if (!sort?.col) return data;

  return [...data].sort((a, b) => {
    let x = a[sort.col];
    let y = b[sort.col];

    // Handle placeholders like '-'
    if (x === "-" || x === null || x === undefined) x = "";
    if (y === "-" || y === null || y === undefined) y = "";

    // Parse date if sorting by created_at or similar fields
    if (sort.col.includes("date") || sort.col === "created_at") {
      x = x ? new Date(x) : new Date(0);
      y = y ? new Date(y) : new Date(0);
    }

    // Handle strings (case-insensitive)
    if (typeof x === "string") x = x.toLowerCase();
    if (typeof y === "string") y = y.toLowerCase();

    if (x < y) return sort.asc ? -1 : 1;
    if (x > y) return sort.asc ? 1 : -1;
    return 0;
  });
};

// Optional helper to toggle sort
export const toggleSort = (currentSort, column) => {
  return {
    col: column,
    asc: currentSort.col === column ? !currentSort.asc : true,
  };
};
