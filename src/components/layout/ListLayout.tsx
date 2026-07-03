import React from "react"

/**
 *  ListLayout is a layout component for rendering a list of items with specific padding and width.
 *  @param children - The content to be rendered within the layout.
 */
export const ListLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="px-5 pt-32 md:pt-40 mx-auto max-w-5xl w-full">
        {children}
    </div>
  )
}

export default ListLayout