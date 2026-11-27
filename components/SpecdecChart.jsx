import data from "../docs/specdec-2026-10-12.json";
import { Bars } from "./PerformanceChart";

export default function SpecdecChart() {
  const chart = (id) => data.charts.find((item) => item.id === id);
  const speed = chart("tok_s");
  const verify = chart("verify_cost");
  const prompts = chart("per_prompt");
  const { headline } = data;
  const verifyMax = Math.max(...verify.series.flatMap((series) => series.values));

  return (
    <section className="performance" aria-labelledby="specdec-heading">
      <div className="performance-heading">
        <div>
          <p className="performance-eyebrow">specdec / <time dateTime={data.measured_on}>October 12</time></p>
          <h2 id="specdec-heading">Faster text generation</h2>
        </div>
        <p className="performance-callout"><strong>{headline.speedup.toFixed(1)}×</strong><span>more tokens per second</span><span>same weights</span></p>
      </div>

      <figure className="performance-chart">
        <figcaption>
          <strong>{speed.title}</strong>
          <span>tokens per second · higher is better</span>
        </figcaption>
        <Bars chart={speed} unit="tokens per second" decimals={1} highlight="mlx_best" />
        <p className="performance-detail">{speed.note}. The MLX row runs llama.cpp&apos;s own weights converted to MLX&apos;s layout: perplexity {headline.ppl_best} against {headline.ppl_reference}. The usual MLX 4-bit conversion reaches {headline.lower_quality_tok_s.toFixed(1)}, but it&apos;s a worse model (perplexity {headline.lower_quality_ppl}), so it isn&apos;t in the chart.</p>
      </figure>

      <details className="performance-breakdown">
        <summary>why the kernel mattered · checking 7 drafts for the price of 1</summary>
        <figure className="performance-chart">
          <figcaption>
            <strong>{verify.title}</strong>
            <span>milliseconds · lower is better</span>
          </figcaption>
          <div className="performance-groups">
            {verify.categories.map((tokens, index) => {
              const group = {
                title: `${tokens} tokens`,
                points: verify.series.map((series) => ({ run: series.id, label: series.label, value: series.values[index] })),
              };
              return (
                <div className="performance-group" key={tokens}>
                  <p className="performance-group-heading"><span>{tokens} {tokens === 1 ? "token" : "tokens"}</span></p>
                  <Bars chart={group} unit="milliseconds" decimals={1} highlight="kernel" scaleMax={verifyMax} />
                </div>
              );
            })}
          </div>
          <p className="performance-detail">Checking 7 drafted tokens is one pass over 8. MLX&apos;s stock kernel reads all the weights again for every 5 rows, so that pass cost almost twice a single token. The new kernel reads each weight once. {verify.note}, measured on the mlx-community 4-bit weights.</p>
        </figure>
      </details>

      <details className="performance-breakdown">
        <summary>it depends on the prompt · 9.6 to 26.2</summary>
        <figure className="performance-chart">
          <figcaption>
            <strong>{prompts.title}</strong>
            <span>tokens per second · higher is better</span>
          </figcaption>
          <Bars chart={prompts} unit="tokens per second" decimals={1} />
          <p className="performance-detail">Code is easy to guess, so most drafts are accepted. Prose is hard to guess, so few are.</p>
        </figure>
      </details>

      <div className="performance-method">
        <p>Measured October 9–12 on an {data.hardware}, on AC power. {data.model}, thinking off.</p>
        <p>In fp32 the speculative loop reproduces plain greedy decoding exactly (12 of 12 runs). In bf16, checking a batch sums in a different order, so the output can change where the top two tokens are nearly tied.</p>
      </div>
    </section>
  );
}
