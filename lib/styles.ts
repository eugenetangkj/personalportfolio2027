/**
 * Typescript file that contains the common Tailwind styles to be used across components and pages
 */

export const navbarStyles = {
    navbarItemNotSelected: "bg-transparent text-zinc-500 hover:bg-zinc-100 hover:text-zinc-600 duration-200",
    navbarItemSelected: "bg-zinc-100 text-zinc-600"
}

export const commonStyles = {
    pageTitle: "font-medium text-3xl md:text-4xl text-zinc-800",
    contentTitle: "text-base text-zinc-700",
    contentText: "text-sm text-zinc-600",
    contentSubtext: "text-xs text-zinc-600",
    hyperlinkContainer: "flex flex-row justify-start gap-x-4 gap-y-1 flex-wrap",
    hyperlink: "text-zinc-500 underline decoration-zinc-300 hover:decoration-zinc-500 duration-200 underline-offset-3",
    horizontalLine: "border-zinc-300"
}

export const tableWithImageStyles = {
    image: "self-start w-50 md:w-40 lg:w-50 xl:w-54 rounded-lg"
}
