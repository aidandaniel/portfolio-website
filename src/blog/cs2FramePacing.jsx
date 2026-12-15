const frameSample = [
  ['2.7 ms', 370],
  ['11.5 ms', 87],
  ['2.2 ms', 455],
  ['11.7 ms', 85],
  ['2.3 ms', 435],
  ['12.0 ms', 83],
  ['1.9 ms', 526],
  ['11.9 ms', 84],
];

function BenchmarkFigure({ file, width, height, title, alt, children }) {
  const src = `${import.meta.env.BASE_URL}blog/cs2-frame-pacing/${file}`;

  return (
    <figure className="blog-post__figure">
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image for ${title} in a new tab`}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </a>
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}

function Cs2FramePacing() {
  return (
    <>
      <p className="blog-post__intro">I should probably be studying for my final exam tmr morning but I am too stuborn to let my computer win.</p>
      <p className="blog-post__intro">I almost spent $600 on an RTX 4070 (still a good deal tho :) ) because CS2 kept stuttering on my Intel Arc B580. I ran <code>fps_max 0</code> in the CS2 console to remove the in-game cap. When I put the cap back on, the stutter came back too.</p>

      <section className="blog-post__section">
        <h3>Baseline with a 144 FPS cap</h3>
        <p>I play at 1280 × 960 stretched on a 144 Hz monitor with a Ryzen 7 5700X and 32 GB of DDR4-3200. orginally i had capped the fps at the same hz as my monitor supported because I remebered hearing once that having it set above caused latency (ableit many moons ago). So I recorded a baseline benchmark with CapFrameX for 60s on both Vulkan and DX11 rendering modes.</p>
        <div className="blog-post__grid">
          <BenchmarkFigure
            file="vulkan-144-fps.png"
            width={1259}
            height={933}
            title="CS2 Vulkan at 144 FPS"
            alt="CapFrameX frame-time graph with dense spikes across the capped Vulkan run."
          >
            Vulkan, capped at 144 FPS. With <code>-vulkan</code> in my Steam launch options, I averaged 139.1 FPS. CapFrameX flagged 73.5% of the run as stuttering.
          </BenchmarkFigure>
          <BenchmarkFigure
            file="dx11-144-fps.png"
            width={1253}
            height={926}
            title="CS2 DX11 at 144 FPS"
            alt="CapFrameX frame-time graph with sharp spikes across the capped DX11 run."
          >
            DX11, capped at 144 FPS. After I removed <code>-vulkan</code>, I averaged 127.9 FPS. CapFrameX still flagged 46.1% of the run as stuttering.
          </BenchmarkFigure>
        </div>
      </section>

      <section className="blog-post__section blog-post__grid">
        <div>
          <h3>What the individual frames showed</h3>
          <p>At a steady 144 FPS, frames should arrive about 6.94 ms apart. But when I took a closer look at the individual frames I found that it was alternating the between fast and slow frames to get an avg of 6.94 causing it to feel choppy.</p>
        </div>
        <table className="blog-post__table">
          <caption>Eight consecutive frames from the benchmark</caption>
          <thead>
            <tr>
              <th scope="col">Frame</th>
              <th scope="col">Frame time</th>
              <th scope="col">Equivalent FPS</th>
            </tr>
          </thead>
          <tbody>
            {frameSample.map(([frameTime, fps], index) => (
              <tr key={index + 1}>
                <th scope="row">{index + 1}</th>
                <td>{frameTime}</td>
                <td>{fps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="blog-post__section blog-post__grid">
        <div>
          <h3>What I changed</h3>
          <p>I switched from Display Scaling to GPU Scaling in Intel Graphics Software and selected Stretch instead of Preserve Aspect Ratio for my 4:3 resolution. I also disabled variable refresh rate and removed the in-game FPS cap with <code>fps_max 0</code>.</p>
        </div>
        <BenchmarkFigure
          file="intel-graphics-settings.png"
          width={1005}
          height={347}
          title="Intel Graphics Software settings"
          alt="Intel Graphics Software display settings for GPU scaling, Stretch, and disabled variable refresh rate."
        />
      </section>

      <section className="blog-post__section">
        <h3>How the uncapped runs compared</h3>
        <div className="blog-post__grid">
          <BenchmarkFigure
            file="vulkan-uncapped.png"
            width={1240}
            height={924}
            title="CS2 Vulkan uncapped"
            alt="CapFrameX frame-time graph with scattered spikes during the uncapped Vulkan run."
          >
            Vulkan averaged 275.2 FPS with a 1% low of 102.9 FPS. CapFrameX flagged 19% of the run as stuttering.
          </BenchmarkFigure>
          <BenchmarkFigure
            file="dx11-uncapped.png"
            width={1237}
            height={931}
            title="CS2 DX11 uncapped"
            alt="CapFrameX frame-time graph with a few isolated spikes during the uncapped DX11 run."
          >
            DX11 averaged 170.5 FPS with a 1% low of 94.4 FPS. It felt smoother to me, and CapFrameX flagged just 0.02 seconds out of a full minute.
          </BenchmarkFigure>
        </div>
      </section>

      <section className="blog-post__section blog-post__grid">
        <div>
          <h3>Isolating the FPS limiter</h3>
          <p>I’d changed a few settings at once, so I went back into CS2 on DX11 and changed just one thing. I set fps_max back to 144, leaving GPU scaling on and variable refresh rate disabled.</p>
          <p>CapFrameX flagged 27.39 seconds of the 60 second retest as stuttering (45.6%). That’s almost exactly what I saw in my original capped run (46.1%). With the cap off, it had flagged just 0.02 seconds.</p>
          <p>With the new scaling and refresh settings still in place, switching the cap back on reproduced the problem.</p>
        </div>
        <BenchmarkFigure
          file="dx11-144-fps-retest.png"
          width={1245}
          height={931}
          title="CS2 DX11 retest at 144 FPS"
          alt="CapFrameX retest with recurring frame-time spikes after restoring the 144 FPS cap."
        />
      </section>

      <section className="blog-post__section">
        <h3>Testing the same thing in Deadlock</h3>
        <p>I tried removing the cap in Deadlock on Vulkan, too. The biggest difference was how much flatter and stable the frame time graph was.</p>
        <div className="blog-post__grid">
          <BenchmarkFigure
            file="deadlock-capped.png"
            width={1269}
            height={916}
            title="Deadlock Vulkan capped"
            alt="CapFrameX frame-time graph with frequent fluctuations during the capped Deadlock run."
          >
            Capped · 69 FPS average, 28.1 FPS 1% low, 1.6% of the run flagged as stuttering.
          </BenchmarkFigure>
          <BenchmarkFigure
            file="deadlock-uncapped.png"
            width={1246}
            height={928}
            title="Deadlock Vulkan uncapped"
            alt="CapFrameX frame-time graph with a flatter trace and a spike near the end of the uncapped Deadlock run."
          >
            Uncapped · 315 FPS average, 144 FPS 1% low, 0.4% of the run flagged as stuttering.
          </BenchmarkFigure>
        </div>
        <p>The uncapped run still had a spike near the end where I tabbed out to my second monitor.</p>
      </section>

      <section className="blog-post__section">
        <h3>Summary</h3>
        <p>Run games that compile on the source 2 engine uncapped if you're playing on an Intel B580 and likely any other Intel GPU.</p>
        <p>up next can I get my printer to work when I need it to :))) (the answer is no).</p>
      </section>
    </>
  );
}

export const cs2FramePacing = {
  slug: 'cs2-frame-pacing',
  title: 'Benchmarking the B580 to fix my stuttering and increase performance',
  date: '2026-12-14',
  Content: Cs2FramePacing,
};
