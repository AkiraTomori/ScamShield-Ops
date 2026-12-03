/** One frame for every public page, header to footer, as wide as the FraudOps pages (`OPS_MAIN`). */
export const PUBLIC_FRAME = "mx-auto w-full max-w-7xl px-4 lg:px-8";

/**
 * Two equal columns from 1024px: the form on the left, the answer on the right, level at the top
 * and at the bottom. Below that everything stacks in document order (form, answer, then anything
 * that sits under the form on a wide screen). No row gap: items that are empty must cost nothing.
 */
export const PUBLIC_GRID = "grid gap-4 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-0";
export const PUBLIC_FORM_COLUMN = "flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1";
export const PUBLIC_ANSWER_COLUMN = "flex min-w-0 flex-col gap-4 lg:col-start-2 lg:row-start-1";
