# AcroForm Field Extractor (LWC)

A Lightning Web Component that reads a PDF's fillable AcroForm fields entirely in the browser — upload a PDF, and it lists every form field's name, type, and current value in a data table. No Apex, no server round-trip; parsing happens client-side via [LWC pdf-lib](https://salesforce.stackexchange.com/questions/370520/lwc-load-static-resource-pdf-to-use-with-third-party-library-pdf-lib).

## Prerequisites

- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) (`sf`)
- Node.js and npm
- A Salesforce org to deploy to

## Setup

```bash
git clone https://github.com/Pratham2703005/AcroForm-Field-Extractor-LWC.git
cd AcroForm-Field-Extractor-LWC
npm install

sf org login web -a <myOrg>
sf project deploy start -o <myOrg>
sf org open -o <myOrg>
```

### Add the component to a page

The component isn't auto-placed anywhere. After deploying:
1. In the org, go to Setup → Lightning App Builder and open App Page.
2. Drag PDF Field Extractor from the custom components list onto the page.
3. Save and activate the page.
4. Open the page and upload a PDF with fillable fields to see the extracted list.
