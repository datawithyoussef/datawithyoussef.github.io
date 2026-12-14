"""Builds reports/customer-churn-analysis-report.pdf from the dashboard screenshots."""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer,
                                Table, TableStyle, Image, PageBreak)

NAVY = colors.HexColor('#1F4E79')
title = ParagraphStyle('t', fontName='Helvetica-Bold', fontSize=18, leading=22,
                       alignment=TA_CENTER, textColor=NAVY, spaceAfter=4)
sub = ParagraphStyle('s', fontName='Helvetica', fontSize=9, leading=12,
                     alignment=TA_CENTER, spaceAfter=8)
h = ParagraphStyle('h', fontName='Helvetica-Bold', fontSize=13, leading=16,
                   textColor=NAVY, spaceBefore=10, spaceAfter=5)
body = ParagraphStyle('b', fontName='Helvetica', fontSize=9.2, leading=13, spaceAfter=3)
bullet = ParagraphStyle('bl', parent=body, leftIndent=12, bulletIndent=2, spaceAfter=4)
cap = ParagraphStyle('c', fontName='Helvetica-Bold', fontSize=10, leading=13,
                     spaceBefore=6, spaceAfter=4)

def stats():
    head = ['Total Customers', 'Churned', 'Churn Rate', 'Lost Monthly Revenue']
    vals = ['6,687', '1,796', '26.86%', '$66,094']
    hs = ParagraphStyle('hs', fontName='Helvetica', fontSize=8.6, leading=11, alignment=TA_CENTER)
    vs = ParagraphStyle('vs', fontName='Helvetica-Bold', fontSize=13.5, leading=17,
                        alignment=TA_CENTER, textColor=NAVY)
    t = Table([[Paragraph(x, hs) for x in head], [Paragraph(x, vs) for x in vals]],
              colWidths=[43 * mm] * 4)
    t.setStyle(TableStyle([
        ('BOX', (0, 0), (-1, -1), 0.6, colors.HexColor('#8FA8BF')),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE')]))
    return t

s = [Spacer(1, 4 * mm),
     Paragraph('Diagnostic Subscription Churn Audit &mdash; Telecom Dataset', title),
     Paragraph('Power BI | DAX | 5-page dashboard', sub),
     stats(),
     Paragraph('Objectives', h)]
for x in ['Measure the churn rate and understand why customers leave.',
          'Identify the customer segments that churn the most.',
          'Analyze how contracts, payment methods, tenure and support calls relate to churn.',
          'Review data usage, international usage and plan fit.']:
    s.append(Paragraph(x, bullet, bulletText='\u2022'))

s.append(Paragraph('Key Insights', h))
insights = [
 ('Competitors:', ' the top churn category, at 45.51% of churned customers.'),
 ('Contracts:', ' month-to-month customers churn at 46.29%, against 11.29% on one-year and 2.78% on two-year contracts.'),
 ('Support calls:', ' churned customers averaged 2.40 service calls, against 0.37 for those who stayed.'),
 ('Age:', ' senior customers churn at 38.46%, above the 26.86% average.'),
 ('International plans:', ' churn is 71.19% among inactive users who have the plan, and 40.34% among active users without it.'),
 ('Data plans:', ' users under 5 GB churn at 34.71% on unlimited plans, against 12.31% without.'),
 ('Groups:', ' customers outside a group churn at 32.85%, while groups of 2 to 6 range from about 6% to 8%.'),
 ('Location:', ' California churns at 63.24%; the next highest state is at 34.81%.')]
for i, (lead, rest) in enumerate(insights, 1):
    s.append(Paragraph('<b>%s</b>%s' % (lead, rest), bullet, bulletText=str(i)))

s.append(Paragraph('Recommendations', h))
for x in ["Compare competitor offers with the business's current plans.",
          'Test incentives that move monthly customers to yearly contracts.',
          'Follow up early with customers who contact support repeatedly.',
          'Review support and offers designed for senior customers.',
          'Match international and data plans to actual usage.',
          'Investigate what is different in California.']:
    s.append(Paragraph(x, bullet, bulletText='\u2022'))
s.append(Spacer(1, 3 * mm))
s.append(Paragraph('These findings are correlations, so each action should be tested before a full rollout.', body))

s.append(PageBreak())
s.append(Paragraph('Dashboard', h))
for label, path in [('Key Insights page', 'assets/1.png'), ('Churn Overview', 'assets/2.png')]:
    s.append(Paragraph(label, cap))
    s.append(Image(path, width=165 * mm, height=165 * mm * 732 / 1307))

s.append(PageBreak())
for label, path in [('Who Churns', 'assets/3.png'), ('Usage & Plans', 'assets/4.png')]:
    s.append(Paragraph(label, cap))
    s.append(Image(path, width=165 * mm, height=165 * mm * 730 / 1305))
s.append(Paragraph('Tools', h))
s.append(Paragraph('Power BI, DAX', body))

doc = BaseDocTemplate('reports/customer-churn-analysis-report.pdf', pagesize=A4,
                      leftMargin=18 * mm, rightMargin=18 * mm, topMargin=14 * mm, bottomMargin=14 * mm)
doc.addPageTemplates([PageTemplate(id='p', frames=[Frame(doc.leftMargin, doc.bottomMargin,
                                                         doc.width, doc.height, id='n')])])
doc.build(s)
print('built', os.path.getsize('reports/customer-churn-analysis-report.pdf'), 'bytes')
