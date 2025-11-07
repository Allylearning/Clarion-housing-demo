export function Footer({ text }: { text: string }) {
  if (!text) return null;
  
  return (
    <footer className="mt-auto border-t py-6 bg-transparent">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <p>{text}</p>
      </div>
    </footer>
  );
}
