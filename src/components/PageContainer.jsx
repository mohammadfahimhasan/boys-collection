function PageContainer({ title, children }) {
  return (
    <div className="min-h-screen bg-gray-50 py-14 px-6">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h1 className="text-3xl font-extrabold mb-10">{title}</h1>
        )}
        {children}
      </div>
    </div>
  );
}

export default PageContainer;