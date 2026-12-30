// Keep the historical frontend and independently reviewed account scopes intact.
import {readFileSync} from 'node:fs';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
import {inspectReviewedFrontend} from './iot-reviewed-frontend-release.mjs';
import {accountReview,inspectAccountSourceAuthorization} from './iot-account-source-authorization.mjs';
import {publicMetadataRecordPath,inspectPublicMetadataSource} from './iot-public-metadata-source.mjs';
export function inspectPublicationSource(root=process.cwd()){
 const read=path=>{try{return JSON.parse(readFileSync(resolve(root,path),'utf8'));}catch{return null;}};
 const historical=inspectReviewedFrontend(root,read('docs/root-reviewed-frontend-release.json'));
 const account=inspectAccountSourceAuthorization(root,read(accountReview.receipt));
 const publicMetadata=inspectPublicMetadataSource(root,read(publicMetadataRecordPath));
 const historicalAllowed=historical.scopedFrontendReleaseAllowed===true,accountAllowed=account.accountSourceAuthorized===true,publicMetadataAllowed=publicMetadata.scopedPublicMetadataAllowed===true;
 return {product:accountReview.product,publicationSourceAuthorized:publicMetadataAllowed||historicalAllowed||accountAllowed,sourceScope:publicMetadataAllowed?'public-search-and-chrome-install':historicalAllowed?'historical-exact-cinematic-source':accountAllowed?accountReview.scope:null,canonicalReleaseGatePassed:false,allOriginalRequiredCIStillRequired:true,historicalCinematicSourceAuthorized:historicalAllowed,accountSourceAuthorized:accountAllowed,publicMetadataSourceAuthorized:publicMetadataAllowed,accountLimits:accountReview.limits,errors:publicMetadataAllowed||historicalAllowed||accountAllowed?[]:['Neither independently scoped receipt authorizes this exact source',...publicMetadata.errors,...account.errors],limit:'Only exact public metadata, historical frontend, or independently reviewed account source is authorized. All original staging/native/browser/security/domain/source-tip/public verification remains required. Pending provider/privacy and activation claims are not certified.'};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const result=inspectPublicationSource();console.log(JSON.stringify(result,null,2));if(!result.publicationSourceAuthorized)process.exitCode=1;}
