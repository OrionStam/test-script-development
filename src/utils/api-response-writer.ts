import fs from 'fs-extra';

//save responses in reports in reports ..reports/api-responses/ 
//json files are update on each api test run 
export async function saveApiResponse(fileName: string, body: unknown) {
  await fs.ensureDir('reports/api-responses');
  await fs.writeJson(`reports/api-responses/${fileName}.json`, body, {
    spaces: 2
  });
}
