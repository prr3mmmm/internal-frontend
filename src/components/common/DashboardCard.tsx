
import type { LucideIcon } from "lucide-react";

type DashboardCardProps = {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description: string;
};

export default function DashboardCard({
  title,
  value,
  icon: Icon,
  description
}: DashboardCardProps) {

  return (
    <div className="rounded-xl border
      border-[#808F85]/20 bg-white p-5
      shadow-sm transition-all duration-300
      hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-start
        justify-between gap-3">

        <p className="text-sm font-medium
          text-[#595959]">
          {title}
        </p>

        <div className="flex h-11 w-11
          shrink-0 items-center justify-center
          rounded-xl bg-[#DCE0D9]">

          <Icon
            size={22}
            className="text-[#6B0F1A]"
            aria-hidden="true"
          />

        </div>

      </div>

      <h2 className="mt-3 break-words text-2xl
        font-bold text-[#31081F]">

        {value}

      </h2>

      <p className="mt-2 text-xs
        leading-relaxed text-[#595959]">

        {description}

      </p>

    </div>
  );
}
