function InfoPage({ title, description, children }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}

export default InfoPage
