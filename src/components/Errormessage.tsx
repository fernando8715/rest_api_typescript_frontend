import type { PropsWithChildren } from "react"

export const Errormessage = ({ children }: PropsWithChildren) => {
    return (
        <div className="bg-red-500 text-white font-bold p-4 mt-5 rounded-xl">
            {children}
        </div>
    )
}
