export default function TD({children}) {
  return (
    <td className="px-2 md:px-6 py-1 text-[8px] md:text-sm text-gray-800 border-b border-gray-300 text-center">{children}</td>
  )
}

export function TH({children}) {
  return (
    <th className="px-2 md:px-6 border-r text-[8px] sm:text-sm border-white pt-1 bg-red-100">{children}</th>
  )
}

