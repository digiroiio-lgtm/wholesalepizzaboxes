"""Builds public/pizza-box-rfp-template.xlsx. Run: python3 scripts/rfp-template.py (needs openpyxl)."""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

NIGHT, KRAFT, INPUT = (PatternFill("solid", fgColor=c) for c in ("14213D", "E3C69D", "FFF9E8"))
LINE = Border(*[Side(style="thin", color="C9CED6")] * 4)
WRAP = Alignment(wrap_text=True, vertical="top")
wb = Workbook()

def sheet(name, title, note, widths, landscape=False):
    ws = wb.create_sheet(name)
    for i, w in enumerate(widths): ws.column_dimensions[chr(65 + i)].width = w
    ws["A1"], ws["A2"] = title, note
    ws["A1"].font, ws["A2"].font = Font(name="Calibri", bold=True, size=16), Font(name="Calibri", color="4A5466")
    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "landscape" if landscape else "portrait"
    ws.page_setup.fitToHeight, ws.sheet_properties.pageSetUpPr.fitToPage = 0, True
    return ws

def table(ws, row, head, rows, inputs):
    for c, h in enumerate(head, 1):
        x = ws.cell(row, c, h); x.font, x.fill, x.alignment, x.border = Font(name="Calibri", bold=True, color="FFFFFF"), NIGHT, WRAP, LINE
    for r, vals in enumerate(rows, row + 1):
        for c in range(1, len(head) + 1):
            x = ws.cell(r, c, vals[c - 1] if c <= len(vals) else None); x.border, x.alignment = LINE, WRAP
            if c in inputs: x.fill = INPUT
    return row + len(rows)

ws = sheet("Start here", "Pizza box request for proposal", "Fill in the yellow cells, then send the file to each vendor.", [34, 62])
end = table(ws, 4, ["Item", "Your details"], [[x] for x in ("Company", "Buyer name and email", "RFP number", "Date sent", "Deadline for vendor questions", "Bid due date and time", "Samples due date", "Sample delivery address", "Samples needed per size", "Contract start and length", "Delivery points (ZIP codes)", "Delivery terms (port, dock or store)", "Payment terms", "Number of vendors to be awarded")], {2})
for i, t in enumerate(("How to use it", "1. Fill in this sheet and the Specification sheet.", "2. Add yearly quantities to the Price sheet.", "3. Delete the Scorecard sheet from the copy you send to vendors.", "4. Copy each vendor's landed total and answers into your own Scorecard.", "Template by Wholesale Pizza Boxes, wholesalepizzaboxes.com. Free to use and change. Not legal advice."), end + 2):
    ws.cell(i, 1, t).font = Font(name="Calibri", bold=t.startswith("How"))

ws = sheet("Specification", "Box specification", "Buyer fills in column B. Vendor fills in columns C and D. Use one copy per size if the board differs.", [30, 34, 34, 34], True)
table(ws, 4, ["Item", "Buyer requires", "Vendor offers", "Difference or comment"], [[x] for x in ("Inside size (L x W x H)", "Size tolerance", "Flute (B, E or other)", "Outer liner: type and weight", "Medium: type and weight", "Inner liner: type and weight", "Edge crush and test method", "Moisture at dispatch", "Vents: number and position", "Print: colors and references", "Coating or grease resistance", "Boxes per bundle", "Boxes per pallet and pallet height", "Food-contact document", "PFAS declaration or test", "Fiber certificate", "Where country of manufacture is shown")], {2, 3, 4})

ws = sheet("Price sheet", "Price per 1,000 boxes, in US dollars", "Buyer fills in size and yearly quantity. Vendor fills in the yellow cells. Totals are calculated.", [22, 15, 13, 13, 13, 13, 15, 17, 15, 14, 18], True)
rows = [[f"{s} inch"] for s in (10, 12, 14, 16, 18)] + [[None]] * 3
for i, r in enumerate(rows, 5):
    rows[i - 5] = r + [None] * 5 + [f'=IF(COUNT(C{i}:F{i})=0,"",SUM(C{i}:F{i}))', f'=IF(OR(G{i}="",B{i}=""),"",B{i}*G{i}/1000)']
end = table(ws, 4, ["Size", "Boxes per year", "Goods", "Ocean freight", "Duty and customs", "Inland delivery", "Landed per 1,000", "Yearly total", "Minimum order", "Lead time, weeks", "Boxes per container"], rows, {1, 2, 3, 4, 5, 6, 9, 10, 11})
ws.cell(end + 1, 7, "Total").font = Font(name="Calibri", bold=True)
t = ws.cell(end + 1, 8, f"=SUM(H5:H{end})"); t.font, t.fill = Font(name="Calibri", bold=True), KRAFT
for r in range(5, end + 2):
    ws.cell(r, 2).number_format = ws.cell(r, 11).number_format = "#,##0"
    for c in range(3, 9): ws.cell(r, c).number_format = '"$"#,##0.00'
for i, t in enumerate(("Date of freight rate", "Date of duty rate", "Country of manufacture", "Price valid until", "Who pays a new duty", "Paper price adjustment rule"), end + 3):
    ws.cell(i, 1, t); ws.merge_cells(start_row=i, start_column=2, end_row=i, end_column=6); ws.cell(i, 2).fill = INPUT
ws.freeze_panes = "B5"

ws = sheet("Vendor questions", "Questions for the vendor", "Short answers are enough. Attach documents where asked.", [6, 70, 60], True)
q = ("Legal company name, address and years in business", "Plant name, address and country for each size", "Are you the manufacturer, an importer or a broker?", "Who is the importer of record?", "Is this product and origin part of an open or recent US trade case?", "Who pays if duty changes after the order?", "Monthly capacity available for this contract", "Lead time for the first order and for repeat orders", "US stock: location, quantity and how long it can be held", "Do you change board or plant without written approval?", "How do you test each batch, and can you send the results?", "What happens when a batch fails the specification?", "How and when must transit damage be reported?", "Can sizes or designs share a container?", "Who owns printing plates and cutting dies?", "Food-contact, PFAS and fiber documents (attach)", "Insurance certificate and tax form (attach)", "Two customers we may contact, if you can share them")
table(ws, 4, ["No.", "Question", "Vendor answer"], [[i, x] for i, x in enumerate(q, 1)], {3})

ws = sheet("Scorecard", "Vendor scorecard", "For your own use. Score each vendor from 1 (poor) to 5 (excellent). Change the weights to suit you; they must add up to 100%.", [38, 12, 14, 14, 14, 14], True)
w = (("Landed cost per usable box", .3), ("Board quality and sample test", .2), ("Supply security and origin", .2), ("Lead time and service", .15), ("Documents", .1), ("Print quality", .05))
end = table(ws, 4, ["Criterion", "Weight", "Vendor A", "Vendor B", "Vendor C", "Vendor D"], [list(x) for x in w], {2, 3, 4, 5, 6})
ws.cell(end + 1, 1, "Weighted score out of 5"); ws.cell(end + 1, 2, f'=SUM(B5:B{end})')
for c in "CDEF": ws[f"{c}{end+1}"] = f'=IF(COUNT({c}5:{c}{end})<{len(w)},"",SUMPRODUCT($B5:$B{end},{c}5:{c}{end}))'; ws[f"{c}{end+1}"].number_format = "0.00"
for c in "ABCDEF": ws[f"{c}{end+1}"].font, ws[f"{c}{end+1}"].fill = Font(name="Calibri", bold=True), KRAFT
for r in range(5, end + 2): ws.cell(r, 2).number_format = "0%"
ws.cell(end + 2, 1, f'=IF(ROUND(B{end+1},4)=1,"","Weights do not add up to 100%")').font = Font(name="Calibri", bold=True, color="C4261D")
dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5", allow_blank=True, showErrorMessage=True, error="Enter a score from 1 to 5"); dv.add(f"C5:F{end}"); ws.add_data_validation(dv)

del wb["Sheet"]
wb.save(Path(__file__).parent.parent / "public/pizza-box-rfp-template.xlsx")
