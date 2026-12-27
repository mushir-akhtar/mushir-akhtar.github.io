---
layout: profile
title: Research
permalink: /research/
kicker: Machine learning
description: "My research lies at the intersection of optimization, efficient learning, and trustworthy AI. I am particularly interested in developing learning algorithms that are robust to data uncertainty, computationally efficient, and capable of providing reliable predictions with meaningful explanations. My research spans kernel methods, randomized neural networks, vision–language models, and time-series foundation models, with an emphasis on the mathematical principles underlying learning, generalization, and uncertainty quantification."
---
<div class="research">
  <div class="contents research-nav" aria-label="Research topics" role="navigation">
    <a href="#diagnosis">Industrial AI</a>
    <a href="#vision">Medical VLMs</a>
    <a href="#sage">Conformal prediction</a>
    <a href="#robustness">Robust learning</a>
    <a href="#networks">Random features</a>
  </div>
  <section class="research-section" id="diagnosis" aria-labelledby="diagnosis-title">
    <div class="study">
      <header>
        <span class="label">Ongoing work at HBKU</span>
        <h2 id="diagnosis-title">Fault detection and diagnosis</h2>
        <ul class="sources" aria-label="Related work"><li><a href="/publications/#J19">Photovoltaic fault isolation</a><span>Manuscript under review</span></li></ul>
      </header>
      <div class="prose">
        <p>A sudden drop in the power output of a photovoltaic plant could indicate an electrical fault. A passing cloud can produce a similar signal. The distinction depends in part on what the irradiance sensor recorded at the same time.</p>
        <p>At HBKU, we are developing a <strong>foundation model for industrial time series</strong>. Can the model recognize a fault when a machine runs at a load or speed absent from the training data?</p>
        <p>A correct diagnosis can still cite the wrong sensor as evidence. I want the model to identify which readings support its diagnosis and when the relevant changes occurred. A central part of this work is to estimate confidence in the diagnosis and in its explanation separately.</p>
      </div>
    </div>
    <figure class="instrument" id="solar-example">
      <figcaption>
        <span class="label">Illustration · Simulated signals</span>
        <h3>Interpreting a drop in solar power</h3>
        <p>The power trace stays fixed.<span class="switch-hint"> Switch between steady and falling irradiance to see what each reading tells us about the drop in output.</span></p>
        <fieldset class="condition">
          <legend>Solar irradiance</legend>
          <label><input name="sun" type="radio" value="steady" checked> Steady</label>
          <label><input name="sun" type="radio" value="falling"> Falling</label>
        </fieldset>
      </figcaption>
      <div class="trace">
        <svg viewBox="0 0 460 178" role="img" aria-labelledby="pv-title pv-desc">
          <title id="pv-title">Solar power and irradiance over time</title>
          <desc id="pv-desc">Power falls as solar irradiance remains steady.</desc>
          <g fill="none" stroke="var(--stroke)" stroke-width="0.8">
            <path d="M4 66H455M4 144H455"/>
            <path d="M68 26V144M144 26V144M220 26V144M296 26V144M372 26V144M448 26V144" stroke-dasharray="2 4"/>
          </g>
          <rect x="216" y="25" width="238" height="119" fill="var(--wine)" opacity=".045"/>
          <path d="M216 25V144" stroke="var(--wine)" opacity=".55" stroke-dasharray="4 4"/>
          <g fill="var(--copy)" font-size="14" font-weight="550">
            <text x="4" y="16" fill="var(--wine)">Power output</text><text x="4" y="94" fill="var(--teal)">Solar irradiance</text>
            <text x="453" y="167" text-anchor="end">Time →</text>
          </g>
          <g fill="none" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">
            <path stroke="var(--wine)" d="M5 35 39 36 58 34 76 35 113 36 159 35 180 34 206 36 216 35 227 54 245 55 262 54 308 56 320 55 351 56 397 54 433 55 453 54"/>
            <path id="sunlight" stroke="var(--teal)" d="M5 113 42 114 66 112 110 113 140 114 177 112 203 113 216 113 230 114 258 113 289 112 350 114 397 113 451 114"/>
          </g>
        </svg>
        <p id="interpretation" aria-live="polite">Irradiance is steady. The drop in power warrants investigation, but these two signals cannot identify a faulty component.</p>
      </div>
    </figure>
  </section>
  <section class="research-section" id="vision" aria-labelledby="vision-title">
    <div class="study">
      <header>
        <span class="label">Multimodal learning</span>
        <h2 id="vision-title">Medical vision–language models</h2>
        <ul class="sources" aria-label="Related work"><li><a href="/publications/#J18">Tuberculosis screening</a><span>Preprint · 2026</span></li><li><a href="/publications/#C18">CALCoDe</a><span>Preprint · 2026</span></li></ul>
      </header>
      <div class="prose">
        <p>Can a vision–language model distinguish tuberculosis from other lung conditions on a chest radiograph? In our study of tuberculosis screening, we compared the same 164 images labeled positive for tuberculosis with three groups of negative images from VinDr-CXR.</p>
        <p>With the model and prompt held fixed, MedSigLIP’s area under the ROC curve (AUROC) fell from <strong>0.918</strong> against images with no reported finding to <strong>0.331</strong> against images labeled as pneumonia. In the latter comparison, the model tended to rank the pneumonia images higher for tuberculosis.</p>
      </div>
    </div>
    <figure class="instrument audit" id="tb-audit">
      <figcaption>
        <span class="label">VinDr-CXR · MedSigLIP</span>
        <h3>Which images count as negatives?</h3>
        <p>Each point is an AUROC estimate for the same clinical prompt. The bars show 95% confidence intervals. An AUROC of 0.5 corresponds to chance ranking.</p>
        <a class="article-link" href="https://arxiv.org/pdf/2609.21763#page=14">TB screening, Table 10 <svg class="ico" aria-hidden="true"><use href="#ext"/></svg></a>
      </figcaption>
      <div class="audit-chart">
        <div class="audit-row">
          <div><strong>No finding</strong> <span>n = 2,051</span></div>
          <div class="estimate"><b>0.918</b> [0.893, 0.942]</div>
          <div class="interval" aria-hidden="true" style="--lo:89.3%;--hi:94.2%;--pt:91.8%"><i></i></div>
        </div>
        <div class="audit-row">
          <div><strong>Pneumonia</strong> <span>n = 210</span></div>
          <div class="estimate"><b>0.331</b> [0.277, 0.388]</div>
          <div class="interval" aria-hidden="true" style="--lo:27.7%;--hi:38.8%;--pt:33.1%"><i></i></div>
        </div>
        <div class="audit-row">
          <div><strong>Lung tumor</strong> <span>n = 73</span></div>
          <div class="estimate"><b>0.380</b> [0.311, 0.451]</div>
          <div class="interval" aria-hidden="true" style="--lo:31.1%;--hi:45.1%;--pt:38.0%"><i></i></div>
        </div>
        <div class="scale" aria-hidden="true"><span>0</span><span>0.5</span><span>1</span></div>
      </div>
    </figure>
    <div class="study note">
      <h3>How many labels remain?</h3>
      <div class="prose">
        <p>In a separate study of skin lesions, M. Tanveer and I developed <a href="https://arxiv.org/pdf/2607.28696#page=9">CALCoDe</a> to improve coverage for classes that a model often misses. On PAD-UFES-20, the prediction set included the correct label in 99.9% of accepted cases. Yet it contained <strong>4.99 of the five possible labels</strong> on average, and the method deferred 32.1% of cases. These figures are averages across four models. Even at this level of coverage, the sets ruled out almost none of the candidate labels.</p>
      </div>
    </div>
  </section>
  <section class="research-section" id="sage" aria-labelledby="sage-title">
    <div class="study">
      <header>
        <span class="label">Trustworthy AI</span>
        <h2 id="sage-title">Conformal prediction for adaptive inference</h2>
        <ul class="sources" aria-label="Related work"><li><a href="/publications/#sage-cp">SAGE-CP</a><span>Preprint · 2026</span></li></ul>
      </header>
      <div class="prose">
        <p>An adaptive ensemble can stop after the first vision–language model or consult additional models. Across ten benchmarks, this routing policy used <strong>70.6% fewer model calls</strong> than running all four models on every image. The challenge is to maintain reliable predictions on both routes.</p>
        <p>We measured coverage, the fraction of images for which the prediction set contains the correct label. On Food-101, a single calibration threshold gave 90.0% coverage overall but only 31.5% on the less reliable route.</p>
        <p>In <strong>SAGE-CP</strong>, M. Tanveer and I learned a routing policy on separate development data, fixed it and calibrated a threshold for each route. On Food-101, coverage on the weaker route rose to 89.0%. Across the ten benchmarks, the lower of the two coverage rates improved on eight and fell slightly on EuroSAT and FGVC-Aircraft.</p>
      </div>
    </div>
    <figure class="finding" id="route-results">
      <figcaption class="figure-head">
        <div>
          <span class="label">SAGE-CP · 90% target coverage</span>
          <h3>Overall and worst-route coverage</h3>
        </div>
        <label class="benchmark-picker" for="benchmark">Dataset
          <select id="benchmark">
            <option value="Macro mean" data-measures="0.900 0.900 0.623 0.887 1.893 2.212 1.177">Mean across 10 datasets</option>
            <option value="Caltech-101" data-measures="0.902 0.901 0.373 0.888 0.937 0.999 1.198">Caltech-101</option>
            <option value="DTD" data-measures="0.895 0.898 0.818 0.877 2.575 2.733 1.227">DTD</option>
            <option value="EuroSAT" data-measures="0.897 0.896 0.895 0.889 4.424 4.424 1.186">EuroSAT</option>
            <option value="FGVC-Aircraft" data-measures="0.898 0.898 0.886 0.874 3.093 3.098 1.113">FGVC-Aircraft</option>
            <option value="Flowers-102" data-measures="0.901 0.898 0.539 0.895 1.044 2.623 1.218">Flowers-102</option>
            <option value="Food-101" data-measures="0.900 0.904 0.315 0.890 0.916 1.089 1.169">Food-101</option>
            <option value="Oxford Pets" data-measures="0.899 0.896 0.306 0.881 0.910 0.979 1.183">Oxford Pets</option>
            <option value="Stanford Cars" data-measures="0.897 0.902 0.481 0.899 0.916 0.983 1.243">Stanford Cars</option>
            <option value="SUN397" data-measures="0.901 0.901 0.841 0.880 1.724 1.771 1.128">SUN397</option>
            <option value="ImageNetV2" data-measures="0.905 0.905 0.779 0.903 2.393 3.418 1.109">ImageNetV2</option>
          </select>
        </label>
      </figcaption>
      <div class="comparison">
        <div>
          <h4>Overall coverage</h4>
          <div class="bar-label">Single threshold <b>90.0%</b></div><div aria-hidden="true" class="track"><i style="width:90.0%"></i></div>
          <div class="bar-label">SAGE-CP <b>90.0%</b></div><div aria-hidden="true" class="track sage"><i style="width:90.0%"></i></div>
        </div>
        <div>
          <h4>Coverage on the weaker route</h4>
          <div class="bar-label">Single threshold <b>62.3%</b></div><div aria-hidden="true" class="track"><i style="width:62.3%"></i></div>
          <div class="bar-label">SAGE-CP <b>88.7%</b></div><div aria-hidden="true" class="track sage"><i style="width:88.7%"></i></div>
        </div>
      </div>
      <p id="route-summary" aria-live="polite">Both methods averaged <strong>1.177 model calls per image</strong>. The mean prediction set contained 1.893 labels with a single threshold and 2.212 with SAGE-CP.</p>
      <p class="method-note">The two methods use identical model scores and routing decisions. Results average five splits per dataset. The cross-dataset mean gives each benchmark equal weight.</p>
      <a class="article-link" href="https://arxiv.org/pdf/2610.23864#page=9">SAGE-CP, Table 2 <svg class="ico" aria-hidden="true"><use href="#ext"/></svg></a>
    </figure>
    <div class="study note">
      <h3>What overall coverage can hide</h3>
      <div class="prose">
        <p>Suppose 10% of images take the second route. A system could miss the correct label on every one of those images and still achieve 90% overall coverage. In <a href="https://arxiv.org/pdf/2610.23864#page=4">Proposition 1</a>, we derive the sharp lower bound for a route of any frequency.</p>
        <p>Once the routing policy is fixed, calibrating each route separately gives a <a href="https://arxiv.org/pdf/2610.23864#page=6">finite-sample coverage guarantee</a> under exchangeability within each route. The observed coverage on a finite test set can still fall below the target.</p>
      </div>
    </div>
  </section>
  <section class="research-section" id="robustness" aria-labelledby="robustness-title">
    <div class="study">
      <header>
        <span class="label">Statistical learning and optimization</span>
        <h2 id="robustness-title">Learning from noisy labels</h2>
        <ul class="sources" aria-label="Related work"><li><a href="/publications/#J1">RoBoSS</a><span>IEEE TPAMI · 2025</span></li><li><a href="/publications/#J2">Wave loss</a><span>Pattern Recognition · 2024</span></li><li><a href="/publications/#J3">HawkEye</a><span>Applied Soft Computing · 2025</span></li><li><a href="/publications/#J17">Barge</a><span>Preprint · 2026</span></li></ul>
      </header>
      <div class="prose">
        <p>A single mislabeled example can fall far on the wrong side of a classifier’s decision boundary. Hinge loss grows linearly with the margin shortfall. In my doctoral work with M. Tanveer and Mohd. Arshad, we designed <strong>RoBoSS</strong> so that the loss approaches a finite limit and its slope tends to zero as the shortfall grows.</p>
        <p>The resulting optimization problem is nonconvex. Because RoBoSS is smooth, we can optimize it with gradient-based methods. We also studied how to limit the effect of outliers in kernel classifiers with <a href="/publications/#J2">Wave loss</a> and in regression with <a href="/publications/#J3">HawkEye</a>.</p>
      </div>
    </div>
    <figure class="instrument loss" id="roboss">
      <figcaption>
        <span class="label">RoBoSS · IEEE TPAMI</span>
        <h3>The penalty for a margin violation</h3>
        <p>For a margin shortfall <i>u</i> &gt; 0 and an upper bound of 1, the RoBoSS loss is</p>
        <p class="loss-math">1 − (1 + <i>au</i>) exp(−<i>au</i>).</p>
        <p>The loss is zero for <i>u</i> ≤ 0. <span class="switch-hint">Vary <i>a</i> to compare the curve with hinge loss.</span></p>
        <label class="adjust" for="shape">Shape parameter <i>a</i> <output id="shape-number" for="shape">3.0</output></label>
        <input type="range" id="shape" min="0.5" max="8" value="3" step="0.1">
        <a class="article-link" href="https://arxiv.org/pdf/2309.02250#page=3">RoBoSS, equation 8 <svg class="ico" aria-hidden="true"><use href="#ext"/></svg></a>
      </figcaption>
      <div>
        <svg class="plot" viewBox="0 0 440 230" role="img" aria-labelledby="curve-title curve-desc">
          <title id="curve-title">RoBoSS and hinge loss</title>
          <desc id="curve-desc">For positive margin shortfall, RoBoSS approaches one and hinge loss grows linearly.</desc>
          <g stroke="var(--stroke)" fill="none">
            <path d="M39 28V188H419"/>
            <path d="M39 108H419M39 28H419M115 28V188M267 28V188" stroke-dasharray="3 5"/>
          </g>
          <g fill="var(--copy)" font-size="14" text-anchor="middle">
            <text x="38" y="16" text-anchor="start">Loss</text>
            <text x="19" y="193">0</text><text x="19" y="113">1</text><text x="19" y="33">2</text>
            <text x="39" y="209">−0.5</text><text x="115" y="209">0</text><text x="267" y="209">1</text><text x="419" y="209">2</text>
            <text x="224" y="226">Margin shortfall, u = 1 − yf(x)</text>
          </g>
          <path d="M39 188H115L419 28" fill="none" stroke="var(--copy)" stroke-width="2" stroke-dasharray="6 5"/>
          <path id="roboss-path" d="M39 188H115L118.80 187.79 L122.60 187.19 L126.40 186.25 L130.20 185.05 L134.00 183.60 L137.80 181.96 L141.60 180.17 L145.40 178.25 L149.20 176.23 L153.00 174.13 L156.80 171.98 L160.60 169.80 L164.40 167.60 L168.20 165.39 L172.00 163.19 L175.80 161.01 L179.60 158.86 L183.40 156.74 L187.20 154.66 L191.00 152.63 L194.80 150.64 L198.60 148.71 L202.40 146.84 L206.20 145.03 L210.00 143.27 L213.80 141.58 L217.60 139.94 L221.40 138.37 L225.20 136.86 L229.00 135.40 L232.80 134.01 L236.60 132.68 L240.40 131.40 L244.20 130.18 L248.00 129.01 L251.80 127.89 L255.60 126.83 L259.40 125.82 L263.20 124.85 L267.00 123.93 L270.80 123.06 L274.60 122.23 L278.40 121.44 L282.20 120.69 L286.00 119.98 L289.80 119.30 L293.60 118.66 L297.40 118.06 L301.20 117.48 L305.00 116.94 L308.80 116.42 L312.60 115.93 L316.40 115.47 L320.20 115.04 L324.00 114.63 L327.80 114.24 L331.60 113.87 L335.40 113.52 L339.20 113.20 L343.00 112.89 L346.80 112.60 L350.60 112.32 L354.40 112.06 L358.20 111.82 L362.00 111.59 L365.80 111.37 L369.60 111.17 L373.40 110.98 L377.20 110.79 L381.00 110.62 L384.80 110.46 L388.60 110.31 L392.40 110.17 L396.20 110.04 L400.00 109.91 L403.80 109.79 L407.60 109.68 L411.40 109.58 L415.20 109.48 L419.00 109.39" fill="none" stroke="var(--wine)" stroke-width="3" stroke-linecap="round"/>
          <circle id="sample" r="5" cx="267" cy="123.93" fill="var(--wine)" stroke="var(--paper)" stroke-width="2"/>
        </svg>
        <div class="line-key"><span>RoBoSS</span><span>Hinge</span></div>
        <p id="effect" aria-live="polite">At u = 1, RoBoSS loss is 0.801 and hinge loss is 1.</p>
      </div>
    </figure>
    <div class="study note">
      <h3>Label noise in rare classes</h3>
      <div class="prose">
        <p>Giving more weight to a rare class can amplify a labeling error in that class. In <a href="https://arxiv.org/abs/2609.16380">Barge</a>, we combined a bounded classification loss with a measure of label reliability that controls how strongly an example is pulled toward its class in the learned representation.</p>
      </div>
    </div>
  </section>
  <section class="research-section" id="networks" aria-labelledby="networks-title">
    <div class="study">
      <header>
        <span class="label">Random-feature neural networks</span>
        <h2 id="networks-title">Data-dependent initialization</h2>
        <ul class="sources" aria-label="Related work"><li><a href="/publications/#C1">CAWI</a><span>AISTATS · 2026</span></li><li><a href="/publications/#J4">XG-RVFL</a><span>Pattern Recognition · 2026</span></li><li><a href="/publications/#C2">Residual-guided networks</a><span>IJCNN · 2026</span></li><li><a href="/publications/#C3">Broad learning with Wave loss</a><span>IJCNN · 2026</span></li></ul>
      </header>
      <div class="prose">
        <p>In a randomized neural network, the input weights can stay fixed for the entire training run. Drawing those weights independently ignores how the input variables vary together. I wanted to use that dependence while keeping the output layer easy to fit.</p>
        <p>In <strong>Copula-Aligned Weight Initialization (CAWI)</strong>, we convert each feature to ranks, fit a copula to capture their dependence, then draw a vector of weights for each hidden unit. We keep the weights fixed and solve for the output layer in closed form, without backpropagation.</p>
      </div>
    </div>
    <figure class="finding copula" id="cawi">
      <figcaption>
        <span class="label">CAWI · Synthetic example</span>
        <h3>How dependence enters the weights</h3>
        <p>The first plot shows the normalized ranks of two features across 96 observations. In the other two plots, each weight has a uniform marginal distribution on [0, 1]. Sampling the weights jointly from a fitted Gaussian copula preserves the tendency of large values to occur together.</p>
      </figcaption>
      <div class="draws">
        <div>
          <h4>Feature ranks</h4>
          <svg viewBox="0 0 260 205" role="img" aria-label="Feature ranks, 96 simulated pairs with positive dependence">
            <path d="M44 16H234V161M44 88.5H234M139 16V161" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/>
            <path d="M44 16V161H234" fill="none" stroke="var(--stroke)"/>
            <path d="M112.6 102.7h.01 M149.8 113.2h.01 M196.8 77.3h.01 M214.4 87.8h.01 M206.6 25.0h.01 M87.1 143.1h.01 M212.5 22.0h.01 M179.2 36.9h.01 M171.3 84.8h.01 M130.2 80.3h.01 M157.6 96.7h.01 M141.9 114.7h.01 M49.9 153.5h.01 M187.0 38.4h.01 M155.6 117.6h.01 M190.9 26.5h.01 M79.3 68.3h.01 M138.0 56.4h.01 M51.8 150.5h.01 M188.9 90.7h.01 M100.8 62.3h.01 M55.8 155.0h.01 M93.0 95.2h.01 M198.7 33.9h.01 M91.0 147.5h.01 M232.0 19.0h.01 M177.2 74.3h.01 M71.4 132.6h.01 M89.1 123.6h.01 M185.0 78.8h.01 M165.4 75.8h.01 M120.4 71.3h.01 M83.2 120.6h.01 M104.7 108.7h.01 M61.6 129.6h.01 M220.3 72.8h.01 M98.8 111.7h.01 M147.8 30.9h.01 M183.1 48.9h.01 M161.5 35.4h.01 M218.3 51.9h.01 M134.1 60.8h.01 M81.2 122.1h.01 M228.1 45.9h.01 M140.0 81.8h.01 M200.7 20.5h.01 M208.5 50.4h.01 M175.2 54.9h.01 M124.3 65.3h.01 M143.9 126.6h.01 M204.6 89.2h.01 M173.3 29.5h.01 M153.7 59.4h.01 M151.7 134.1h.01 M85.1 125.1h.01 M181.1 53.4h.01 M47.9 152.0h.01 M53.8 159.5h.01 M69.5 141.6h.01 M136.1 110.2h.01 M67.5 146.1h.01 M192.9 41.4h.01 M210.5 32.4h.01 M46.0 156.5h.01 M118.4 99.7h.01 M167.4 98.2h.01 M114.5 116.2h.01 M94.9 128.1h.01 M194.8 47.4h.01 M126.3 104.2h.01 M108.6 101.2h.01 M132.1 83.3h.01 M128.2 92.2h.01 M159.6 69.8h.01 M216.4 44.4h.01 M65.5 149.0h.01 M75.3 119.1h.01 M163.5 93.7h.01 M59.7 144.6h.01 M73.4 105.7h.01 M102.8 138.6h.01 M77.3 135.6h.01 M57.7 107.2h.01 M116.5 57.9h.01 M63.6 158.0h.01 M230.1 17.5h.01 M96.9 137.1h.01 M224.2 39.9h.01 M222.2 28.0h.01 M145.9 66.8h.01 M122.4 131.1h.01 M169.4 86.3h.01 M226.2 23.5h.01 M110.6 140.1h.01 M106.7 63.8h.01 M202.7 42.9h.01" fill="none" stroke="var(--copy)" stroke-linecap="round" stroke-width="4.3" opacity=".83"/>
            <g font-size="12" fill="var(--copy)" text-anchor="middle">
              <text x="44" y="177">0</text><text x="234" y="177">1</text><text x="139" y="197">Feature 1</text>
              <text x="32" y="164">0</text><text x="32" y="20">1</text><text transform="translate(16 89) rotate(-90)">Feature 2</text>
            </g>
          </svg>
        </div>
        <div>
          <h4>Independent weights</h4>
          <svg viewBox="0 0 260 205" role="img" aria-label="Independent weights, 96 simulated pairs with independent coordinates">
            <path d="M44 16H234V161M44 88.5H234M139 16V161" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/>
            <path d="M44 16V161H234" fill="none" stroke="var(--stroke)"/>
            <path d="M202.2 82.4h.01 M168.0 109.7h.01 M53.6 140.2h.01 M68.6 29.1h.01 M133.9 75.1h.01 M211.1 20.2h.01 M110.4 158.6h.01 M53.1 80.2h.01 M106.6 113.9h.01 M232.9 87.2h.01 M101.2 93.2h.01 M53.3 20.3h.01 M134.1 125.8h.01 M177.9 53.9h.01 M158.2 87.2h.01 M136.0 137.8h.01 M149.2 37.5h.01 M218.2 158.2h.01 M230.3 141.7h.01 M48.5 140.2h.01 M193.0 21.1h.01 M75.5 141.3h.01 M116.0 115.0h.01 M145.1 49.0h.01 M220.3 36.1h.01 M126.0 60.2h.01 M164.8 66.9h.01 M201.7 24.5h.01 M169.8 144.3h.01 M156.1 77.6h.01 M171.0 128.8h.01 M152.7 142.5h.01 M190.0 132.8h.01 M54.0 28.1h.01 M176.2 24.9h.01 M130.9 64.0h.01 M158.8 95.3h.01 M138.3 27.2h.01 M206.2 95.8h.01 M138.8 154.0h.01 M49.1 64.7h.01 M99.6 66.0h.01 M77.2 130.2h.01 M145.6 32.9h.01 M221.1 83.3h.01 M216.3 88.7h.01 M187.2 62.5h.01 M62.0 103.2h.01 M173.5 150.5h.01 M129.1 24.3h.01 M204.6 149.4h.01 M44.9 48.3h.01 M117.6 18.6h.01 M216.1 114.7h.01 M158.0 140.7h.01 M192.2 103.3h.01 M85.7 20.6h.01 M71.9 103.2h.01 M214.3 69.0h.01 M165.6 31.3h.01 M185.7 117.9h.01 M198.2 72.7h.01 M182.1 123.7h.01 M140.1 145.6h.01 M116.8 34.4h.01 M107.8 32.7h.01 M168.1 104.6h.01 M176.7 36.2h.01 M57.7 105.7h.01 M129.9 50.0h.01 M133.2 40.5h.01 M132.7 130.5h.01 M50.6 21.5h.01 M144.4 103.4h.01 M55.3 102.8h.01 M57.2 73.7h.01 M75.6 85.6h.01 M205.2 100.1h.01 M174.3 73.6h.01 M189.1 106.7h.01 M116.3 145.8h.01 M152.7 35.3h.01 M73.4 22.2h.01 M92.3 43.3h.01 M60.4 58.5h.01 M77.9 153.0h.01 M133.0 54.2h.01 M226.4 87.1h.01 M76.1 122.9h.01 M127.2 71.6h.01 M198.6 52.0h.01 M114.9 54.1h.01 M57.3 41.2h.01 M149.8 39.4h.01 M90.3 49.2h.01 M169.6 79.0h.01" fill="none" stroke="var(--muted)" stroke-linecap="round" stroke-width="4.3" opacity=".83"/>
            <g font-size="12" fill="var(--copy)" text-anchor="middle">
              <text x="44" y="177">0</text><text x="234" y="177">1</text><text x="139" y="197">Weight 1</text>
              <text x="32" y="164">0</text><text x="32" y="20">1</text><text transform="translate(16 89) rotate(-90)">Weight 2</text>
            </g>
          </svg>
        </div>
        <div>
          <h4>CAWI weights</h4>
          <svg viewBox="0 0 260 205" role="img" aria-label="CAWI weights, 96 simulated pairs with positive dependence">
            <path d="M44 16H234V161M44 88.5H234M139 16V161" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/>
            <path d="M44 16V161H234" fill="none" stroke="var(--stroke)"/>
            <path d="M70.9 146.3h.01 M50.0 136.2h.01 M139.5 140.2h.01 M122.3 148.5h.01 M184.3 32.7h.01 M82.1 94.0h.01 M139.0 84.1h.01 M71.1 143.9h.01 M91.2 136.6h.01 M190.4 56.9h.01 M157.2 66.9h.01 M141.5 135.9h.01 M87.7 67.4h.01 M63.6 130.5h.01 M200.1 20.4h.01 M134.4 98.3h.01 M58.7 147.8h.01 M81.1 138.2h.01 M168.6 45.7h.01 M45.4 159.5h.01 M168.3 87.2h.01 M137.6 118.8h.01 M196.7 103.1h.01 M95.6 134.5h.01 M229.9 18.5h.01 M108.0 67.5h.01 M84.0 77.8h.01 M125.9 132.4h.01 M62.2 110.1h.01 M61.7 137.0h.01 M186.2 65.1h.01 M126.4 70.9h.01 M171.7 100.0h.01 M91.9 49.0h.01 M189.4 55.0h.01 M58.1 127.5h.01 M85.9 146.4h.01 M109.7 72.2h.01 M224.3 50.0h.01 M57.1 154.0h.01 M82.0 113.3h.01 M166.7 66.5h.01 M109.2 137.2h.01 M101.2 113.9h.01 M160.0 81.8h.01 M193.6 54.6h.01 M222.7 28.6h.01 M64.1 159.6h.01 M66.6 149.0h.01 M169.5 42.4h.01 M186.2 61.4h.01 M145.2 104.7h.01 M85.5 94.6h.01 M86.3 144.5h.01 M196.0 37.2h.01 M200.1 47.8h.01 M96.0 124.3h.01 M63.6 155.1h.01 M109.9 111.7h.01 M63.0 116.3h.01 M164.3 105.0h.01 M52.0 153.3h.01 M98.6 64.5h.01 M53.3 156.7h.01 M167.3 58.7h.01 M105.6 132.6h.01 M188.9 61.2h.01 M135.3 47.1h.01 M79.1 129.9h.01 M213.9 42.9h.01 M130.9 107.3h.01 M232.7 20.1h.01 M119.2 116.4h.01 M45.1 158.6h.01 M81.7 72.6h.01 M84.6 110.4h.01 M174.1 39.7h.01 M168.8 137.8h.01 M211.3 55.8h.01 M226.7 40.5h.01 M45.1 160.3h.01 M216.3 48.3h.01 M228.8 24.9h.01 M152.3 91.4h.01 M52.8 132.2h.01 M156.6 80.0h.01 M103.7 129.1h.01 M137.9 38.4h.01 M224.9 21.3h.01 M93.1 108.1h.01 M107.3 105.3h.01 M129.1 104.6h.01 M122.4 100.0h.01 M199.8 38.4h.01 M150.1 97.6h.01 M180.4 94.9h.01" fill="none" stroke="var(--wine)" stroke-linecap="round" stroke-width="4.3" opacity=".83"/>
            <g font-size="12" fill="var(--copy)" text-anchor="middle">
              <text x="44" y="177">0</text><text x="234" y="177">1</text><text x="139" y="197">Weight 1</text>
              <text x="32" y="164">0</text><text x="32" y="20">1</text><text transform="translate(16 89) rotate(-90)">Weight 2</text>
            </g>
          </svg>
        </div>
      </div>
      <p class="method-note">The fitted Gaussian copula has a correlation parameter of 0.84. Each panel shows 96 simulated pairs.</p>
      <a class="article-link" href="https://proceedings.mlr.press/v300/akhtar26a.html">CAWI, AISTATS 2026 <svg class="ico" aria-hidden="true"><use href="#ext"/></svg></a>
    </figure>
    <div class="study note">
      <h3>Choosing a copula</h3>
      <div class="prose">
        <p>Across 83 classification datasets, mean test accuracy was 78.08% with independent initialization and 79.35% with the best CAWI variant on each dataset. <a href="https://arxiv.org/pdf/2605.12580#page=9">Table 5</a> uses test accuracy to identify that best variant retrospectively. For a new dataset, the choice of copula would need to be made on training or validation data.</p>
        <div class="paper-links"><a href="https://github.com/mtanveer1/CAWI">CAWI code <svg class="ico" aria-hidden="true"><use href="#ext"/></svg></a><a href="/publications/">All publications <svg class="ico" aria-hidden="true"><use href="#arr"/></svg></a></div>
      </div>
    </div>
  </section>
</div>
