import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">없는 화면입니다</h1>
      <p className="mt-3 text-lg">주소가 바뀌었거나 잘못 입력됐습니다.</p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-brand px-5 font-semibold text-white"
      >
        처음으로
      </Link>
    </>
  )
}
