import { useState } from "react";

// Independent examples from MOMO_Piggy (develop), docs/11_DEMO_MVP_HAI_KY.md.
const income = 26000000,
  fixed = 9115000,
  variable = 6432500;
const surplus = income - fixed - variable;
const budget = Math.floor(surplus / 100000) * 100000;
const trip = 1950000,
  home = 5300000;
const extra = budget - trip - home;
const repair = 5000000;

export function CashFlow({ vi }: { vi: boolean }) {
  const [choice, setChoice] = useState(0);
  const t = (en: string, vn: string) => (vi ? vn : en);
  const money = (v: number) => v.toLocaleString(vi ? "vi-VN" : "en-US") + " ₫";
  const scenarios = [
    {
      label: t("Default", "Mặc định"),
      values: [trip, home, 0, extra],
      note: t(
        "After the two contributions, the remaining 3,150,000 ₫ goes into the emergency fund.",
        "Sau khi góp cho hai mục tiêu, 3.150.000 ₫ còn lại vào quỹ khẩn cấp.",
      ),
    },
    {
      label: t("Speed up both", "Tăng tốc cả hai"),
      values: [trip + extra / 2, home + extra / 2, 0, 0],
      note: t(
        "Split the extra money equally. Each goal gets another 1,575,000 ₫. This month the emergency fund stays flat.",
        "Chia đều phần dư, mỗi mục tiêu nhận thêm 1.575.000 ₫. Tháng này quỹ khẩn cấp giữ nguyên.",
      ),
    },
    {
      label: t("Add tuition", "Thêm học phí"),
      values: [trip, home, 1000000, extra - 1000000],
      note: t(
        "Set aside 1,000,000 ₫ a month for tuition. The trip and home contributions stay the same.",
        "Dành 1.000.000 ₫ mỗi tháng cho học phí. Khoản góp đi Nhật và mua nhà vẫn giữ nguyên.",
      ),
    },
    {
      label: t("Month 2 · Repair", "Kỳ 2 · Sửa xe"),
      values: [trip, budget - repair - trip, 0, 0],
      note: t(
        "Starting from the default plan, a 5,000,000 ₫ repair uses up the spare cash. Piggy keeps the trip on track and cuts the home contribution by 1,850,000 ₫ for this month.",
        "Từ kế hoạch mặc định, 5.000.000 ₫ sửa xe dùng hết phần dư. Piggy giữ nguyên khoản đi Nhật và giảm 1.850.000 ₫ tiền góp mua nhà trong kỳ này.",
      ),
    },
  ];
  const { values, note } = scenarios[choice];
  const total = values.reduce((a, b) => a + b, 0);
  const labels = [
    t("Japan", "Đi Nhật"),
    t("Home", "Mua nhà"),
    t("Tuition", "Học phí"),
    t("Emergency fund", "Quỹ khẩn cấp"),
  ];
  const cash = [fixed, variable, surplus];
  const costs = [
    t("Fixed expenses", "Chi cố định"),
    t("Average variable expenses", "Chi biến đổi trung bình"),
    t("Left over", "Còn lại"),
  ];
  return (
    <div className="cash">
      <div className="cashIn">
        <span className="caption">
          {t("Simulated data", "Dữ liệu mô phỏng")}
        </span>
        <h3>{t("Monthly income", "Thu nhập tháng")}</h3>
        <strong>{money(income)}</strong>
        <div className="cashBand" aria-hidden="true">
          {cash.map((value, n) => (
            <i key={n} style={{ width: (value / income) * 100 + "%" }} />
          ))}
        </div>
        <dl>
          {cash.map((value, n) => (
            <div key={n}>
              <dt>{costs[n]}</dt>
              <dd>{money(value)}</dd>
            </div>
          ))}
        </dl>
        <p>
          {t(
            "Piggy rounds the surplus down to 10,400,000 ₫. The plan targets 24 million ₫ for Japan in 12 months and 400 million ₫ for a home in five years.",
            "Piggy làm tròn phần dư xuống 10.400.000 ₫. Hai mục tiêu là 24 triệu đi Nhật sau 12 tháng và 400 triệu mua nhà sau 5 năm.",
          )}
        </p>
      </div>
      <div className="cashOut">
        <h3>{t("How would you split it?", "Bạn sẽ chia thế nào?")}</h3>
        <div
          role="group"
          aria-label={t("Compare scenarios", "So sánh kịch bản")}
        >
          {scenarios.map(({ label }, n) => (
            <button
              key={n}
              aria-pressed={choice === n}
              onClick={() => setChoice(n)}
            >
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <dl>
            {values.map((value, n) => (
              <div key={n}>
                <dt>{labels[n]}</dt>
                <dd>{money(value)}</dd>
                <div className="cashBar" aria-hidden="true">
                  <i style={{ transform: "scaleX(" + value / budget + ")" }} />
                </div>
              </div>
            ))}
          </dl>
          <div className="cashTotal">
            {t("Total allocated", "Tổng phân bổ")} <b>{money(total)}</b>
          </div>
          <p>{note}</p>
        </div>
      </div>
    </div>
  );
}
