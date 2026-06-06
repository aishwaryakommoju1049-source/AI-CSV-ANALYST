// Lightweight mock data so the whole UI works without a backend.

export type UploadRecord = {
  id: string
  name: string
  rows: number
  cols: number
  sizeKb: number
  uploadedAt: string
  status: 'Ready' | 'Processing'
}

export const mockHistory: UploadRecord[] = [
  { id: 'u_1042', name: 'BlinkIT-Grocery-Data.csv', rows: 8523, cols: 12, sizeKb: 742, uploadedAt: '2026-06-04 14:21', status: 'Ready' },
  { id: 'u_1041', name: 'customer_churn_q2.csv', rows: 21044, cols: 28, sizeKb: 3120, uploadedAt: '2026-06-02 09:08', status: 'Ready' },
  { id: 'u_1039', name: 'web_sessions_may.csv', rows: 154200, cols: 17, sizeKb: 18800, uploadedAt: '2026-05-29 18:44', status: 'Ready' },
  { id: 'u_1036', name: 'inventory_snapshot.csv', rows: 4310, cols: 9, sizeKb: 388, uploadedAt: '2026-05-21 11:02', status: 'Ready' },
]

export const mockChart = [
  { name: 'Jan', value: 4200 },
  { name: 'Feb', value: 5100 },
  { name: 'Mar', value: 4800 },
  { name: 'Apr', value: 6400 },
  { name: 'May', value: 7300 },
  { name: 'Jun', value: 8100 },
]

export const mockColumns = ['Item_Identifier', 'Item_Weight', 'Item_Fat_Content', 'Item_Type', 'Outlet_Size', 'Outlet_Sales']
export const mockPreview = [
  { Item_Identifier: 'FDA15', Item_Weight: 9.3, Item_Fat_Content: 'Low Fat', Item_Type: 'Dairy', Outlet_Size: 'Medium', Outlet_Sales: 3735.1 },
  { Item_Identifier: 'DRC01', Item_Weight: 5.92, Item_Fat_Content: 'Regular', Item_Type: 'Soft Drinks', Outlet_Size: 'Medium', Outlet_Sales: 443.4 },
  { Item_Identifier: 'FDN15', Item_Weight: 17.5, Item_Fat_Content: 'Low Fat', Item_Type: 'Meat', Outlet_Size: 'High', Outlet_Sales: 2097.2 },
  { Item_Identifier: 'FDX07', Item_Weight: 19.2, Item_Fat_Content: 'Regular', Item_Type: 'Fruits', Outlet_Size: 'Small', Outlet_Sales: 732.3 },
  { Item_Identifier: 'NCD19', Item_Weight: 8.93, Item_Fat_Content: 'Low Fat', Item_Type: 'Household', Outlet_Size: 'High', Outlet_Sales: 994.7 },
]

export type Activity = { action: string; detail: string; at: string }

export const mockActivity: Activity[] = [
  { action: 'Generated SQL', detail: 'Top selling item types by outlet size', at: '2026-06-05 16:02' },
  { action: 'Trained model', detail: 'Random Forest on Outlet_Sales · R² 0.91', at: '2026-06-05 15:40' },
  { action: 'Engineered features', detail: '5 new columns from BlinkIT-Grocery-Data', at: '2026-06-05 15:10' },
  { action: 'Uploaded dataset', detail: 'BlinkIT-Grocery-Data.csv · 8,523 rows', at: '2026-06-04 14:21' },
  { action: 'Opened Power BI', detail: 'Sales Overview — FY26', at: '2026-06-04 11:55' },
]

export const ROLES = [
  'Data Analyst',
  'Data Scientist',
  'Data Engineer',
  'BI Developer',
  'Product Manager',
  'Executive / Leadership',
]
