import { CSSClasses } from '../data/types'

const colorDark = '#222'
const colorDark2 = '#666'
const colorGray = '#e3e3e3'
const colorWhite = '#fff'

const styles: CSSClasses = {
  dark: {
    color: colorDark,
  },

  white: {
    color: colorWhite,
  },

  'bg-dark': {
    backgroundColor: colorDark2,
  },

  'bg-gray': {
    backgroundColor: colorGray,
  },

  flex: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'nowrap',
  },

  'w-auto': {
    flex: 1,
    paddingRight: '8px',
  },

  'ml-30': {
    flex: 1,
  },

  'w-100': {
    width: '100%',
  },

  'w-50': {
    width: '50%',
  },

  'w-55': {
    width: '55%',
  },

  'w-45': {
    width: '45%',
  },

  'w-60': {
    width: '60%',
  },

  'w-40': {
    width: '40%',
  },

  'w-48': {
    width: '48%',
  },

  'w-17': {
    width: '17%',
  },

  'w-18': {
    width: '18%',
  },

  row: {
    borderBottom: `1px solid ${colorGray}`,
  },

  'mt-40': {
    marginTop: '40px',
  },

  'mt-30': {
    marginTop: '30px',
  },

  'mt-20': {
    marginTop: '20px',
  },

  'mt-10': {
    marginTop: '10px',
  },

  'mb-5': {
    marginBottom: '5px',
  },

  'p-4-8': {
    padding: '4px 8px',
  },

  'p-5': {
    padding: '5px',
  },

  'pb-10': {
    paddingBottom: '10px',
  },

  right: {
    textAlign: 'right',
  },

  center: {
    textAlign: 'center',
  },

  'align-center': {
    alignItems: 'center',
  },

  'mr-20': {
    marginRight: '20px',
  },

  bold: {
    fontWeight: 'bold',
  },

  'fs-20': {
    fontSize: '20px',
  },

  'fs-32': {
    fontSize: '32px',
  },

  'fs-45': {
    fontSize: '45px',
  },

  page: {
    fontFamily: 'Nunito',
    fontSize: '13px',
    color: '#555',
    padding: '30px 35px',
  },

  span: {
    padding: '4px 12px 4px 0',
  },

  // Address lines (company details, Bill To). Less vertical padding than
  // 'span' so these stacked lines read as one block and leave room for the
  // Payment Details section on page 1. PDF-only: see `.tight` in _layout.scss.
  tight: {
    paddingTop: '1px',
    paddingBottom: '1px',
  },

  // Keep logos in proportion and stop tall/portrait logos pushing the page down.
  // Mirrors `.logo .image__img` in src/scss/_app.scss.
  logo: {
    display: 'block',
    maxHeight: '100px',
    objectFit: 'contain',
    objectPosition: 'left top',
  },

  'logo-col': {
    flexShrink: 0,
    marginRight: '8px',
  },

  'doc-title-col': {
    flexShrink: 0,
    paddingLeft: '8px',
  },

  'bank-row': {
    borderBottom: '1px solid #e3e3e3',
  },

  'mt-5': {
    marginTop: '5px',
  },

  'mm-row': {
    border: '1px solid #222',
    marginTop: '8px',
    display: 'flex',
    flexDirection: 'row',
  },

  'flex-nowrap': {
    flexWrap: 'nowrap',
  },

  'currency-input': {
    flex: 0,
    paddingRight: '4px',
  },

  // Bank / mobile money table cells have no vertical padding in the PDF (the
  // text inside already gets 4px top/bottom from 'span'). This is tighter than
  // the HTML editor (src/scss/_layout.scss) so the Payment Details block, which
  // never splits across pages, fits on page 1 of a typical invoice.
  'bank-table': {
    border: '1px solid #222',
  },

  'bt-row': {
    borderBottom: '1px solid #222',
    display: 'flex',
    flexDirection: 'row',
  },

  'bt-last-row': {
    borderBottom: 'none',
  },

  'bt-label': {
    width: '50%',
    borderRight: '1px solid #222',
    padding: '0 8px',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  'bt-value': {
    width: '50%',
    padding: '0 8px',
    textAlign: 'center',
  },

  'bt-cell': {
    padding: '0 8px',
  },
}

export default styles
