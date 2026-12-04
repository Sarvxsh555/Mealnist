import { Picture } from "../Picture";
import { SplitText } from "../SplitText";

/**
 * Factual section. Figures are attributed and phrased as estimates:
 * - ~11% melanistic: da Silva et al. (2017), PLoS ONE 12(4): e0170378
 * - recessive ASIP mutation in leopards: Schneider et al. (2012), PLoS ONE 7(12): e50386
 */
export function OneInTen() {
  return (
    <section id="melanism" className="melanism" aria-labelledby="melanism-title">
      <h2 id="melanism-title" className="sr-only">
        One in ten: melanism in leopards
      </h2>
      <div className="melanism__big display" aria-hidden="true">
        <span data-parallax="-18">1</span>
        <span className="melanism__in" data-parallax="8">
          in
        </span>
        <span data-parallax="22">10</span>
      </div>

      <div className="melanism__body">
        <SplitText as="p" className="melanism__head display" text={"The spots\nnever left."} />

        <div className="melanism__cols">
          <div className="melanism__fact" data-reveal>
            <p className="mono mono--amber">01 — Same cat</p>
            <p>
              A “black panther” isn't a separate species. In Asia and Africa it is a leopard, <em>Panthera pardus</em>,
              carrying a change in a single pigment gene.
            </p>
          </div>
          <div className="melanism__fact" data-reveal>
            <p className="mono mono--amber">02 — One gene</p>
            <p>
              In leopards, melanism has been traced to a recessive mutation in the <em>ASIP</em> gene. A cub needs a
              copy from both parents to be born black — which is why spotted and black cubs can share a litter.
            </p>
          </div>
          <div className="melanism__fact" data-reveal>
            <p className="mono mono--amber">03 — About one in ten</p>
            <p>
              A 2017 study that mapped leopard records across the species' range put the overall frequency of melanism at
              about 11% — rising in moist Asian forests and approaching zero in most open, dry habitats.
            </p>
          </div>
          <div className="melanism__fact" data-reveal>
            <p className="mono mono--amber">04 — Still there</p>
            <p>
              The rosettes don't disappear; the background darkens to meet them. In strong side light — or in infrared
              camera traps — the pattern shows clearly.
            </p>
          </div>
        </div>

        <div className="melanism__photos">
          <figure className="melanism__photo" data-clip="left">
            <Picture name="doc_rosettes" sizes="(max-width: 900px) 100vw, 50vw" />
            <figcaption className="mono">
              Wild black leopard in Tadoba, rosettes visible in daylight. Photo: Atul.rewild / Wikimedia Commons (CC BY-SA 4.0)
            </figcaption>
          </figure>
          <figure className="melanism__photo melanism__photo--tall" data-clip="right">
            <Picture name="doc_stare" sizes="(max-width: 900px) 100vw, 34vw" />
            <figcaption className="mono">
              Wild black panther in Kabini. Photo: Darshan Ganapathy / Wikimedia Commons (CC BY-SA 4.0)
            </figcaption>
          </figure>
        </div>

        <p className="melanism__sources mono" data-reveal>
          Sources: da Silva L.G. et al., “Mapping black panthers: macroecological modeling of melanism in leopards”,{" "}
          <a className="link-u" href="https://doi.org/10.1371/journal.pone.0170378" target="_blank" rel="noopener noreferrer">
            PLoS ONE, 2017
          </a>
          . Schneider A. et al., “How the leopard hides its spots: ASIP mutations and melanism in wild cats”,{" "}
          <a className="link-u" href="https://doi.org/10.1371/journal.pone.0050386" target="_blank" rel="noopener noreferrer">
            PLoS ONE, 2012
          </a>
          .
        </p>
      </div>
    </section>
  );
}
