/** 데이터 문장의 **강조**와 ~~흐린 작은 글씨~~를 화면에 옮긴다. 강조 색은 strong으로 정한다 */
export function RichText({ text, strong = "" }: { text: string; strong?: string }) {
  return text.split(/(\*\*.+?\*\*|~~.+?~~)/).map((part, i) => {
    if (part.startsWith("**"))
      return (
        <strong key={i} className={strong}>
          {part.slice(2, -2)}
        </strong>
      );
    if (part.startsWith("~~"))
      return (
        <span key={i} className="text-[13px] whitespace-nowrap text-muted">
          {part.slice(2, -2)}
        </span>
      );
    return part;
  });
}
