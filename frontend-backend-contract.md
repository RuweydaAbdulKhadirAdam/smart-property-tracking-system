# Frontend / Backend API Contract

The frontend uses `VITE_API_BASE_URL` (default `http://localhost:5000/api/v1`) and sends JSON with a Bearer access token for protected calls.

| Feature | Frontend route | Backend endpoint | Method | Role | Request / response |
|---|---|---|---|---|---|
| Register | `/register` | `/auth/register` | POST | Public | `{fullName,email,phone?,password}` → `{accessToken,refreshToken,user}` |
| Login | `/login` | `/auth/login` | POST | Public | `{identifier,password}` → `{accessToken,refreshToken,user}` |
| Register property | `/user/properties/register` | `/properties` | POST | USER | `{category,brand,model,color,description,identifiers,purchaseInfo?,images?}` → property document |
| My properties | `/user/properties` | `/properties/my` | GET | USER | No body → property array |
| Property details | `/user/properties/:id` | `/properties/:id` | GET | Owner / authorized role | No body → property document |
| Report lost | `/user/reports/lost/:propertyId` | `/properties/:id/report-lost` | POST | USER owner | `{region,district,location?,description?}` → report document |
| Report stolen | `/user/reports/stolen/:propertyId` | `/properties/:id/report-stolen` | POST | USER owner | `{region,district,location?,description?}` → report document |
| My reports | `/user/reports` | `/reports/my` | GET | USER | No body → report array |
| Verification | `/check-device` | `/verification/check` | POST | Public / authenticated | `{identifier}` → `{result,purchaseAllowed,verificationId,property?}` |
| Shop verification | `/shopkeeper/verify` | `/shopkeeper/verification/check` | POST | SHOPKEEPER | `{identifier}` → privacy-safe verification result |
| Transactions | `/user/transactions` | `/transactions/my` | GET | Authenticated | No body → transaction array |
| Encounters | `/shopkeeper/encounters` | `/shopkeeper/encounters` | GET | SHOPKEEPER | No body → encounter array |
| Notifications | `/user/notifications` | `/notifications` | GET | Authenticated | No body → notification array |
| Mark notifications read | Notifications page | `/notifications/:id/read` | PATCH | Recipient | No body → notification |
| User dashboard | `/user/dashboard` | `/dashboard/user` | GET | USER | No body → aggregate counts |
| Shopkeeper dashboard | `/shopkeeper/dashboard` | `/dashboard/shopkeeper` | GET | SHOPKEEPER | No body → aggregate counts |
| Police dashboard | `/police/dashboard` | `/dashboard/police` | GET | POLICE | No body → district aggregate counts |
| Police national search | `/police/search` | `/police/property-search` | GET | POLICE | Current backend expects query/body identifier validation |

The backend derives `ownerId` from the authenticated user. The frontend never sends an owner override. `NOT_REGISTERED` is displayed distinctly from `CLEAR`; LOST and STOLEN are never presented as purchasable.
