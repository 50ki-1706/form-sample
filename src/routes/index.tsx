import { createFileRoute,Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="p-8">
      <h1 className='text-3xl font-bold'>このサイトはユーザビリティなフォームのサンプルです</h1>
      <div className="p-8">
        <p>入力フォームの最適化は<a href="https://ja.wikipedia.org/wiki/%E5%85%A5%E5%8A%9B%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A0%E6%9C%80%E9%81%A9%E5%8C%96" className='text-blue-500 hover:underline'>EFO</a>ともいいます。</p>
        <br />
        <h2 className='text-2xl font-semibold'>フォーム一覧</h2>
        <ul>
          <li>
            <Link to="/address-form" className='text-blue-500 hover:underline'>住所フォーム</Link>
          </li>
          <li>
            <Link to="/application-form" className='text-blue-500 hover:underline'>申し込みフォーム</Link>
          </li>
        </ul>
        <br />
        <h2 className='text-2xl font-semibold'>参考</h2>
        <ul>
          <li><a href="https://blog.kenall.jp/entry/address-form-best-practice" className='text-blue-500 hover:underline'>これだけは押さえよう！住所フォームの作り方</a></li>
          <li><a href="https://ics.media/entry/11221/?utm_source=chatgpt.com" className='text-blue-500 hover:underline'>今どきの入力フォームはこう書く！</a></li>
          <li><a href="https://zenn.dev/yumemi_inc/articles/c1c83cb4cdcaa8?utm_source=chatgpt.com" className='text-blue-500 hover:underline'>人に優しいフォームを作ろう、特に日本人に</a></li>
        </ul>
      </div>
    </div>
  )
}
