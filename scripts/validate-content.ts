import {
  formatValidationReport,
  validateStatusData,
} from '../lib/validate-status-data'

const issues = validateStatusData()
const report = formatValidationReport(issues)

console.log(report)

const hasErrors = issues.some((i) => i.severity === 'error')
process.exit(hasErrors ? 1 : 0)
