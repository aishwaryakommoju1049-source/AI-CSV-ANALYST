from fastapi import APIRouter, UploadFile, File
import pandas as pd
import os

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_csv(file: UploadFile = File(...)):

    file_path = f"{UPLOAD_DIR}/{file.filename}"

    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)

    df = pd.read_csv(file_path)

    numeric_columns = df.select_dtypes(include='number').columns.tolist()

    chart_data = []

    if len(numeric_columns) > 0:

        first_numeric = numeric_columns[0]

        chart_data = [

            {
                "name": str(i),
                "value": float(v) if pd.notna(v) else 0
            }

            for i, v in enumerate(df[first_numeric].head(10))
        ]

    return {

        "filename": file.filename,

        "rows": len(df),

        "columns": list(df.columns),

        "preview": df.head(10).fillna("").to_dict(orient="records"),

        "numeric_columns": numeric_columns,

        "chart_data": chart_data
    }