import { useState } from "react";
import { uid, useStore } from "../lib/store";
import { REVIEW_TAGS } from "../lib/carpool";
import { Card } from "./ui";

export default function ReviewForm({ aboutId, aboutName, rideId, role, onDone }: { aboutId: string; aboutName: string; rideId: string; role: "driver" | "passenger"; onDone?: () => void }) {
  const { set } = useStore(); const [rating, setRating] = useState(5); const [tags, setTags] = useState<string[]>([]); const [text, setText] = useState("");
  const submit = (e: React.FormEvent) => { e.preventDefault();
    set((x) => ({ ...x, pReviews: [{ id: uid(), rideId, aboutId, author: "You", role, rating, tags, text, date: new Date().toISOString().slice(0, 10) }, ...x.pReviews] })); onDone?.(); };
  return (
    <Card><b>Rate {aboutName} as a {role}</b>
      <form onSubmit={submit}>
        <div className="stars">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={n <= rating ? "on" : ""} aria-label={`${n} stars`} onClick={() => setRating(n)}>★</button>)}</div>
        <div className="chips">{REVIEW_TAGS.map((t) => <button type="button" key={t} className={tags.includes(t) ? "on" : ""} onClick={() => setTags((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]))}>{t}</button>)}</div>
        <textarea rows={2} placeholder="Was the fare and timing as listed? Anything others should know?" value={text} onChange={(e) => setText(e.target.value)} />
        <button>Submit review</button></form>
    </Card>
  );
}
