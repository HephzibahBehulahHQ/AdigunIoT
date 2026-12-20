// Historical cinematic and independently root-reviewed account scopes stay separate.
import {readFileSync} from 'node:fs';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
import {inspectReviewedFrontend} from './iot-reviewed-frontend-release.mjs';
import {accountReview,inspectAccountSourceAuthorization} from './iot-account-source-authorization.mjs';
export function inspectPublicationSource(root=process.cwd()){
 const read=path=>{try{return JSON.parse(readFileSync(resolve(root,path),'utf8'));}catch{return null;}};
 const historical=inspectReviewedFrontend(root,read('docs/root-reviewed-frontend-release.json'));
 const account=inspectAccountSourceAuthorization(root,read(accountReview.receipt));
 const historicalAllowed=historical.scopedFrontendReleaseAllowed===true,accountAllowed=account.accountSourceAuthorized===true;
 return {product:accountReview.product,publicationSourceAuthorized:historicalAllowed||accountAllowed,sourceScope:historicalAllowed?'historical-exact-cinematic-source':accountAllowed?accountReview.scope:null,canonicalReleaseGatePassed:false,allOriginalRequiredCIStillRequired:true,historicalCinematicSourceAuthorized:historicalAllowed,accountSourceAuthorized:accountAllowed,accountLimits:accountReview.limits,errors:historicalAllowed||accountAllowed?[]:['Neither independently scoped receipt authorizes this exact source',...account.errors],limit:'Source scope only; all original staging/native/browser/security/domain/source-tip/public verification remains required. Pending provider/privacy and activation claims are not certified.'};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const result=inspectPublicationSource();console.log(JSON.stringify(result,null,2));if(!result.publicationSourceAuthorized)process.exitCode=1;}
