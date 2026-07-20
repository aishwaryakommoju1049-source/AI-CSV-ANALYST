// Shared config for the "Programming with Data" language pages.

export type LangKey = 'python' | 'r' | 'matlab' | 'scala'

export interface LangInfo {
  name: string
  badge: string          // short label shown in the icon tile
  tool: string           // external notebook / IDE name
  toolUrl: string        // where the external tool opens
  comment: string        // line-comment token, used by the mock runner
  sample: string         // starter code for the in-browser editor
  desc: string
}

export const LANGS: Record<LangKey, LangInfo> = {
  python: {
    name: 'Python',
    badge: 'Py',
    tool: 'Jupyter Notebook',
    toolUrl: 'http://localhost:8888',
    comment: '#',
    desc: 'pandas, NumPy & scikit-learn. Open Jupyter or use the in-browser editor.',
    sample: `import pandas as pd

df = pd.read_csv("data.csv")
print(df.head())
print(df.describe())`,
  },
  r: {
    name: 'R',
    badge: 'R',
    tool: 'RStudio',
    toolUrl: 'http://localhost:8787',
    comment: '#',
    desc: 'dplyr, ggplot2 & tidyverse. Open RStudio or code in the browser.',
    sample: `df <- read.csv("data.csv")
head(df)
summary(df)`,
  },
  matlab: {
    name: 'MATLAB',
    badge: 'M',
    tool: 'MATLAB Online',
    toolUrl: 'https://matlab.mathworks.com',
    comment: '%',
    desc: 'Matrix computing & toolboxes. Launch MATLAB Online or edit here.',
    sample: `T = readtable("data.csv");
head(T)
summary(T)`,
  },
  scala: {
    name: 'Scala',
    badge: 'Sc',
    tool: 'Scastie',
    toolUrl: 'https://scastie.scala-lang.org',
    comment: '//',
    desc: 'Spark & big-data pipelines. Open Scastie or use the in-browser editor.',
    sample: `val df = spark.read
  .option("header", "true")
  .csv("data.csv")

df.show()
df.printSchema()`,
  },
}

export const LANG_ORDER: LangKey[] = ['python', 'r', 'matlab', 'scala']
