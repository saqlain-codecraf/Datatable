

export const PageLayout: React.FC<{
    children: React.ReactNode
}> = (props) => {
    return (
        <div
            className="px-6 py-8 min-h-[calc(100dvh-62px)] "
        >
            {
                props.children
            }
        </div>
    )
}