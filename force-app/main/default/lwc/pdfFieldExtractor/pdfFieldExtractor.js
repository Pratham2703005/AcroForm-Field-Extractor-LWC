import { LightningElement } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import PDF_LIB from '@salesforce/resourceUrl/pdfLib';

const COLUMNS = [
    { label: 'Field Name', fieldName: 'name' },
    { label: 'Type', fieldName: 'type' },
    { label: 'Value', fieldName: 'value' }
];

export default class PdfFieldExtractor extends LightningElement {
    columns = COLUMNS;
    isLibReady = false;
    isProcessing = false;
    fields = [];
    errorMessage = '';

    get hasFields() {
        return this.fields.length > 0;
    }

    connectedCallback() {
        loadScript(this, PDF_LIB).then(() => {
            this.isLibReady = true;
        });
    }

    async handleFileChange(event) {
        const file = event.target.files[0];
        if (!file) {
            return;
        }

        this.isProcessing = true;
        this.errorMessage = '';
        this.fields = [];

        try {
            const bytes = await file.arrayBuffer();
            const pdfDoc = await window.PDFLib.PDFDocument.load(bytes);
            const formFields = pdfDoc.getForm().getFields();

            if (formFields.length === 0) {
                this.errorMessage = 'This PDF has no fillable AcroForm fields.';
            } else {
                this.fields = formFields.map((field) => ({
                    name: field.getName(),
                    type: this.getFieldType(field),
                    value: this.getFieldValue(field)
                }));
            }
        } catch (error) {
            this.errorMessage = "Couldn't read this PDF, or it has no fillable fields.";
        } finally {
            this.isProcessing = false;
        }
    }

    getFieldType(field) {
        const { PDFTextField, PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup, PDFButton, PDFSignature } =
            window.PDFLib;
        if (field instanceof PDFTextField) {
            return 'Text';
        }
        if (field instanceof PDFCheckBox) {
            return 'Checkbox';
        }
        if (field instanceof PDFDropdown) {
            return 'Dropdown';
        }
        if (field instanceof PDFOptionList) {
            return 'Option List';
        }
        if (field instanceof PDFRadioGroup) {
            return 'Radio Group';
        }
        if (field instanceof PDFButton) {
            return 'Button';
        }
        if (field instanceof PDFSignature) {
            return 'Signature';
        }
        return 'Unknown';
    }

    getFieldValue(field) {
        if (typeof field.getText === 'function') {
            return field.getText() || '';
        }
        if (typeof field.isChecked === 'function') {
            return field.isChecked() ? 'checked' : 'unchecked';
        }
        if (typeof field.getSelected === 'function') {
            const selected = field.getSelected();
            return Array.isArray(selected) ? selected.join(', ') : selected || '';
        }
        return '';
    }
}
