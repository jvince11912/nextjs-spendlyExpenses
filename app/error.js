"use client"

export default function ErrorPage() {
    return (
        <main>
            <h1>Somthing went wrong</h1>
            <p className="muted">Wecould not load your expenses. Check data /expenses for type</p>
            <button className="button" onClick={() => retry()}>Try again</button>
        </main>
    )
}