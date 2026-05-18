import { Parser } from 'json2csv';

export const exportToCSV = <T>(data: T[], fields: string[]): string => {
  const json2csvParser = new Parser({ fields });
  return json2csvParser.parse(data);
};
