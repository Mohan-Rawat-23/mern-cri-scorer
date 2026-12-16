export default function Page({ title, text }: { title: string; text: string }) {
  return <section className="container page-placeholder"><span className="section-kicker">CRICKETSCORE</span><h1>{title}</h1><p>{text}</p></section>
}
