export default function SkillBar({ name, score }) {
  return (
    <div className="skill">
      <div className="between"><span>{name}</span><span className="muted">{score}%</span></div>
      <div className="track"><div className="fill" style={{ width: score + '%' }} /></div>
    </div>
  )
}