# BanjirGuard 4.5.2 | Water regression and presentation notes

## How to demonstrate it

Open **Pulau-Hujan.html**. Select **Bangun kota → an unused island → Kampung kecil → Turunkan hujan → Hujan deras**. Watch **Daya serap tanah**. At the end expand **Ke mana air pergi?**. The green line shows the model's average soil absorption capacity over the hour. **Air meresap** shows the amount of water that actually entered the ground, averaged over the whole map. These measure different things. The capacity is a rate in mm/hour. The absorbed amount is a depth in mm.

**Suggested explanation**

“Our earlier version gave each surface a constant absorption rate. We used field measurements from Yogyakarta to fit a linear regression for how absorption capacity changes as soil gets wet. Every simulated 15 seconds the game uses that estimate to limit the water entering the ground. The remaining water can flow downhill, enter a clear drain or collect on the surface. We check that none of the water disappears from the calculation.”

## What was trained

The source is Ivan Setyo Prabowo, Nursetiawan and Burhan Barid, *Evaluasi Nilai Infiltrasi Jenis Penutup Lahan di Universitas Muhammadiyah Yogyakarta*, [seminar manuscript, page 7, Tables 3 and 4](https://etd.umy.ac.id/id/eprint/21028/10/Naskah%20Publikasi.pdf#page=7). The included CSV transcribes numerical double-ring measurements from two campus sites. Each site has three bare-soil points and three grass points. Every column is the drop in water level over one five-minute interval in millimetres. Empty values mean no reported observation. The paper uses the Horton method. This project's regression is an independent approximation using its raw observations.

There are 92 readings across 12 points, with repeated observations at each point. Divide each reading by the first five-minute reading at that same point to cancel the local scale. Use 12 initial readings as references, 60 responses at minutes 10, 15, 20, 25 and 30 for fitting, and 20 later readings for a separate plateau check. The two sites are the units of cross-validation. This is a small dataset.

**Target and predictor**  
Let x = elapsed minutes minus 5 and y = current interval drop divided by the first interval drop. Fit y − 1 = βx using ordinary least squares through the origin. The fitted coefficient β = Σ[x(y − 1)] / Σ[x²] = −0.02584883 per minute. The reference ratio at minute 5 is 1 by definition. The model interpolates from minute 5 through minute 30. Outside that window, the game holds the nearest endpoint to avoid negative rates or unsupported extrapolation. At 30 effective wet minutes the fitted capacity is about 35.4% of its initial value.

## What the game adds

Each soil tile tracks effective wet time separately. It advances by 0.25 minute multiplied by the fraction of available infiltration capacity used during each step. This is a game assumption that slows the decline during light rain. The field experiment measured time under ponded conditions. Drying between storms, groundwater, heterogeneous soil depths, pipe networks and changes of soil properties during a storm are outside this model.

For each tile, the relative rate is divided by its 240-step mean under continuous supply, then multiplied by the original 4.5 nominal surface rate. This preserves the nominal one-hour capacity with plentiful water while changing the timing of infiltration. Each step accepts the smaller of available water and estimated capacity divided by 240. Water left on the surface continues through the existing conservative solver.

Grass, sports fields, trees, gardens, rice fields, hills, forests, orchards and play areas share the learned time profile. Extending the profile to these land types, retaining their original relative rates and holding the plateau after minute 30 are design assumptions. Wells, paved areas, roofs, beach sand, water channels and drains keep their previous parameters. Completely paved maps hide the soil meter.

## Evaluation and limits

Train with one entire site and test on the other, then reverse. The target is a dimensionless fraction of the point's first reading. The constant baseline uses only the training site's mean response. Lower MAE is better.

| Held-out site | Intervals at 10–30 min | Regression MAE | Constant mean MAE |
| --- | ---: | ---: | ---: |
| 1 | 30 | 0.1716 | 0.2079 |
| 2 | 30 | 0.1334 | 0.1587 |
| Pooled | 60 | 0.1525 | 0.1833 |

The field response error decreased by about 16.8% relative to this baseline in the fitted time range. On the additional 35–45 minute readings, the plateau approximation did better at site 1 (0.1880 versus 0.3867 MAE) and worse at site 2 (0.2771 versus 0.0908). Neither site supplies a full hour of observations. The deployed slope is refit on both sites after cross-validation. The results do not establish real-city flood accuracy.

**Controlled gameplay comparison**  
The test toggles only the infiltration model in the original village under heavy rain.

| Elapsed | Fixed rate in 4.5 | Regression in 4.5.1 |
| --- | ---: | ---: |
| 15 min | 4.2% flooded | 0.5% flooded |
| 30 min | 60.6% flooded | 51.2% flooded |
| 60 min | 88.2% flooded | 88.3% flooded |

The difference illustrates a change in timing. It does not measure a real reduction in flooding. **Tanya Ruru** still uses its separate 48-tree model, retrained with simulated outcomes from the updated solver. The older server laboratory uses a separate regression on the flood index dataset. The 4.6 prediction and planning screens are absent.

## Reproduce from the project root

Python 3.11+ and Node.js 24 are sufficient for the following commands. Back up the model files if experimenting. The first two commands write model weights and evaluation reports. The third rebuilds the offline HTML.

```sh
python3 ai/train-infiltration.py
node ai/train-advisor.mjs
node tests/standalone.cjs
node tests/infiltration.mjs
node tests/pulau.mjs
node tests/trial-maps.mjs
node tests/advisor.mjs
```

Use `py -3` in place of `python3` on Windows if needed. Inspect `ai/infiltration-evaluation.json`, `ai/data/umy-infiltration.csv`, `frontend/infiltration-model.mjs`, `frontend/infiltration.mjs` and `frontend/island.mjs`. The training script is run during development. The game reads its fitted coefficient offline. Students' actions do not retrain the model.
