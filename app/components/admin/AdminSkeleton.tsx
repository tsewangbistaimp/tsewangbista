import { CardGridSkeleton } from "../ui/states";
import "./admin.css";

export default function AdminSkeleton({ label }: { label: string }) {
  return <main className="ad-loading"><CardGridSkeleton count={6} label={label} /></main>;
}
