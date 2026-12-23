import type { MDXContent } from "mdx/types";
import aiFeaturesApproval from "./ai-features/approval.mdx";
import aiFeaturesChatHistory from "./ai-features/chat-history.mdx";
import aiFeaturesChoose from "./ai-features/choose.mdx";
import aiFeaturesCost from "./ai-features/cost.mdx";
import aiFeaturesDocumentAnswers from "./ai-features/document-answers.mdx";
import aiFeaturesEvals from "./ai-features/evals.mdx";
import aiFeaturesGraph from "./ai-features/graph.mdx";
import aiFeaturesPlan from "./ai-features/plan.mdx";
import aiFeaturesSafety from "./ai-features/safety.mdx";
import aiFeaturesStreaming from "./ai-features/streaming.mdx";
import aiFeaturesStructuredOutput from "./ai-features/structured-output.mdx";
import aiFeaturesTools from "./ai-features/tools.mdx";
import aiWorkflowAiAccess from "./ai-workflow/ai-access.mdx";
import aiWorkflowDebugging from "./ai-workflow/debugging.mdx";
import aiWorkflowProjectRules from "./ai-workflow/project-rules.mdx";
import aiWorkflowRefactoring from "./ai-workflow/refactoring.mdx";
import aiWorkflowReviewOutput from "./ai-workflow/review-output.mdx";
import aiWorkflowSafeGit from "./ai-workflow/safe-git.mdx";
import aiWorkflowTaskBreakdown from "./ai-workflow/task-breakdown.mdx";
import apiCallingApis from "./api/calling-apis.mdx";
import apiErrorFormat from "./api/error-format.mdx";
import apiIdempotency from "./api/idempotency.mdx";
import apiRealtime from "./api/realtime.mdx";
import apiRequestValidation from "./api/request-validation.mdx";
import apiRestBasics from "./api/rest-basics.mdx";
import apiStatusCodes from "./api/status-codes.mdx";
import apiVersioning from "./api/versioning.mdx";
import apiWebhooks from "./api/webhooks.mdx";
import auth2faPasskey from "./auth/2fa-passkey.mdx";
import authAccountManagement from "./auth/account-management.mdx";
import authDesign from "./auth/auth-design.mdx";
import authChooseMethod from "./auth/choose-method.mdx";
import authEmailVerification from "./auth/email-verification.mdx";
import authLogin from "./auth/login.mdx";
import authLogout from "./auth/logout.mdx";
import authOauth from "./auth/oauth.mdx";
import authPasswordReset from "./auth/password-reset.mdx";
import authRegister from "./auth/register.mdx";
import authSessionVsJwt from "./auth/session-vs-jwt.mdx";
import authorizationAccessTests from "./authorization/access-tests.mdx";
import authorizationChooseModel from "./authorization/choose-model.mdx";
import authorizationDataOwnership from "./authorization/data-ownership.mdx";
import authorizationMemberManagement from "./authorization/member-management.mdx";
import authorizationMultiTenant from "./authorization/multi-tenant.mdx";
import authorizationPermissionMatrix from "./authorization/permission-matrix.mdx";
import authorizationRbac from "./authorization/rbac.mdx";
import authorizationServerSideChecks from "./authorization/server-side-checks.mdx";
import backgroundJobsCron from "./background-jobs/cron.mdx";
import backgroundJobsExportImport from "./background-jobs/export-import.mdx";
import backgroundJobsIdempotentJobs from "./background-jobs/idempotent-jobs.mdx";
import backgroundJobsJobList from "./background-jobs/job-list.mdx";
import backgroundJobsOutbox from "./background-jobs/outbox.mdx";
import backgroundJobsQueues from "./background-jobs/queues.mdx";
import backgroundJobsRetries from "./background-jobs/retries.mdx";
import backgroundJobsWhenToUseWorkers from "./background-jobs/when-to-use-workers.mdx";
import coreApiContract from "./core/api-contract.mdx";
import coreArchitecture from "./core/architecture.mdx";
import coreCrossCheck from "./core/cross-check.mdx";
import coreErd from "./core/erd.mdx";
import coreReleasePlan from "./core/release-plan.mdx";
import coreRequirements from "./core/requirements.mdx";
import coreScreenFlow from "./core/screen-flow.mdx";
import coreStatusRules from "./core/status-rules.mdx";
import databaseBackups from "./database/backups.mdx";
import databaseConnectionPool from "./database/connection-pool.mdx";
import databaseConstraints from "./database/constraints.mdx";
import databaseDataAccess from "./database/data-access.mdx";
import databaseIndexes from "./database/indexes.mdx";
import databaseMigrations from "./database/migrations.mdx";
import databasePagination from "./database/pagination.mdx";
import databaseRaceConditions from "./database/race-conditions.mdx";
import databaseReports from "./database/reports.mdx";
import databaseSearch from "./database/search.mdx";
import databaseSoftDelete from "./database/soft-delete.mdx";
import databaseTransactions from "./database/transactions.mdx";
import deploymentCiCd from "./deployment/ci-cd.mdx";
import deploymentDocker from "./deployment/docker.mdx";
import deploymentDomainHttps from "./deployment/domain-https.mdx";
import deploymentEnvironments from "./deployment/environments.mdx";
import deploymentGoLive from "./deployment/go-live.mdx";
import deploymentHosting from "./deployment/hosting.mdx";
import deploymentIncidents from "./deployment/incidents.mdx";
import deploymentLogging from "./deployment/logging.mdx";
import deploymentMonitoring from "./deployment/monitoring.mdx";
import emailNotificationsDeliverability from "./email-notifications/deliverability.mdx";
import emailNotificationsEmailProviders from "./email-notifications/email-providers.mdx";
import emailNotificationsEmailTemplates from "./email-notifications/email-templates.mdx";
import emailNotificationsMessageList from "./email-notifications/message-list.mdx";
import emailNotificationsNotifications from "./email-notifications/notifications.mdx";
import emailNotificationsQueuedEmails from "./email-notifications/queued-emails.mdx";
import fileStorageFilePlan from "./file-storage/file-plan.mdx";
import fileStorageImages from "./file-storage/images.mdx";
import fileStorageObjectStorage from "./file-storage/object-storage.mdx";
import fileStorageSecureUploads from "./file-storage/secure-uploads.mdx";
import fileStorageSignedUrls from "./file-storage/signed-urls.mdx";
import frontendAccessibility from "./frontend/accessibility.mdx";
import frontendApiClient from "./frontend/api-client.mdx";
import frontendComponentStructure from "./frontend/component-structure.mdx";
import frontendForms from "./frontend/forms.mdx";
import frontendJavascriptSize from "./frontend/javascript-size.mdx";
import frontendLoadingErrorStates from "./frontend/loading-error-states.mdx";
import frontendRendering from "./frontend/rendering.mdx";
import frontendSeoSharing from "./frontend/seo-sharing.mdx";
import frontendState from "./frontend/state.mdx";
import mobileAppUpdates from "./mobile/app-updates.mdx";
import mobileBuildSigning from "./mobile/build-signing.mdx";
import mobileChooseApp from "./mobile/choose-app.mdx";
import mobileDeepLinks from "./mobile/deep-links.mdx";
import mobileDeviceTesting from "./mobile/device-testing.mdx";
import mobileLogin from "./mobile/login.mdx";
import mobileOffline from "./mobile/offline.mdx";
import mobilePermissions from "./mobile/permissions.mdx";
import mobilePlan from "./mobile/plan.mdx";
import mobilePushNotifications from "./mobile/push-notifications.mdx";
import mobileScreens from "./mobile/screens.mdx";
import mobileStoreRelease from "./mobile/store-release.mdx";
import paymentsPaymentFlow from "./payments/payment-flow.mdx";
import paymentsPaymentMethods from "./payments/payment-methods.mdx";
import paymentsReconciliation from "./payments/reconciliation.mdx";
import paymentsRefunds from "./payments/refunds.mdx";
import paymentsSellerBalance from "./payments/seller-balance.mdx";
import paymentsSubscriptions from "./payments/subscriptions.mdx";
import performanceCacheInvalidation from "./performance/cache-invalidation.mdx";
import performanceCdn from "./performance/cdn.mdx";
import performanceMeasureFirst from "./performance/measure-first.mdx";
import performanceNPlus1 from "./performance/n-plus-1.mdx";
import performanceRedis from "./performance/redis.mdx";
import performanceWhenToCache from "./performance/when-to-cache.mdx";
import securityCors from "./security/cors.mdx";
import securityCsrf from "./security/csrf.mdx";
import securityDependencies from "./security/dependencies.mdx";
import securityInputValidation from "./security/input-validation.mdx";
import securityPasswordHashing from "./security/password-hashing.mdx";
import securityPersonalData from "./security/personal-data.mdx";
import securityRateLimiting from "./security/rate-limiting.mdx";
import securitySecrets from "./security/secrets.mdx";
import securitySecurityHeaders from "./security/security-headers.mdx";
import securitySqlInjection from "./security/sql-injection.mdx";
import securitySsrf from "./security/ssrf.mdx";
import securityThreatMap from "./security/threat-map.mdx";
import securityXss from "./security/xss.mdx";
import testingE2e from "./testing/e2e.mdx";
import testingIntegration from "./testing/integration.mdx";
import testingTestData from "./testing/test-data.mdx";
import testingTestPlan from "./testing/test-plan.mdx";
import testingUnit from "./testing/unit.mdx";
import testingWhatToTest from "./testing/what-to-test.mdx";
import uiComponentLibrary from "./ui/component-library.mdx";
import uiDesignTokens from "./ui/design-tokens.mdx";
import uiLayout from "./ui/layout.mdx";
import uiTablesLists from "./ui/tables-lists.mdx";
import uiUiText from "./ui/ui-text.mdx";
import uiVisualHierarchy from "./ui/visual-hierarchy.mdx";

// Peta subtopik yang sudah ditulis ke file MDX-nya. Kunci: "<topic>/<subtopic>". Dibuat ulang oleh skrip, urut abjad.
// Setiap kunci di sini harus punya `ready: true` di topics.ts (dicek saat render).
// Import statis, bukan dinamis: validasi prefetch Next.js gagal memuat komponen client dari MDX yang di-import dinamis.
export const contentRegistry: Record<string, MDXContent> = {
	"ai-features/approval": aiFeaturesApproval,
	"ai-features/chat-history": aiFeaturesChatHistory,
	"ai-features/choose": aiFeaturesChoose,
	"ai-features/cost": aiFeaturesCost,
	"ai-features/document-answers": aiFeaturesDocumentAnswers,
	"ai-features/evals": aiFeaturesEvals,
	"ai-features/graph": aiFeaturesGraph,
	"ai-features/plan": aiFeaturesPlan,
	"ai-features/safety": aiFeaturesSafety,
	"ai-features/streaming": aiFeaturesStreaming,
	"ai-features/structured-output": aiFeaturesStructuredOutput,
	"ai-features/tools": aiFeaturesTools,
	"ai-workflow/ai-access": aiWorkflowAiAccess,
	"ai-workflow/debugging": aiWorkflowDebugging,
	"ai-workflow/project-rules": aiWorkflowProjectRules,
	"ai-workflow/refactoring": aiWorkflowRefactoring,
	"ai-workflow/review-output": aiWorkflowReviewOutput,
	"ai-workflow/safe-git": aiWorkflowSafeGit,
	"ai-workflow/task-breakdown": aiWorkflowTaskBreakdown,
	"api/calling-apis": apiCallingApis,
	"api/error-format": apiErrorFormat,
	"api/idempotency": apiIdempotency,
	"api/realtime": apiRealtime,
	"api/request-validation": apiRequestValidation,
	"api/rest-basics": apiRestBasics,
	"api/status-codes": apiStatusCodes,
	"api/versioning": apiVersioning,
	"api/webhooks": apiWebhooks,
	"auth/2fa-passkey": auth2faPasskey,
	"auth/account-management": authAccountManagement,
	"auth/auth-design": authDesign,
	"auth/choose-method": authChooseMethod,
	"auth/email-verification": authEmailVerification,
	"auth/login": authLogin,
	"auth/logout": authLogout,
	"auth/oauth": authOauth,
	"auth/password-reset": authPasswordReset,
	"auth/register": authRegister,
	"auth/session-vs-jwt": authSessionVsJwt,
	"authorization/access-tests": authorizationAccessTests,
	"authorization/choose-model": authorizationChooseModel,
	"authorization/data-ownership": authorizationDataOwnership,
	"authorization/member-management": authorizationMemberManagement,
	"authorization/multi-tenant": authorizationMultiTenant,
	"authorization/permission-matrix": authorizationPermissionMatrix,
	"authorization/rbac": authorizationRbac,
	"authorization/server-side-checks": authorizationServerSideChecks,
	"background-jobs/cron": backgroundJobsCron,
	"background-jobs/export-import": backgroundJobsExportImport,
	"background-jobs/idempotent-jobs": backgroundJobsIdempotentJobs,
	"background-jobs/job-list": backgroundJobsJobList,
	"background-jobs/outbox": backgroundJobsOutbox,
	"background-jobs/queues": backgroundJobsQueues,
	"background-jobs/retries": backgroundJobsRetries,
	"background-jobs/when-to-use-workers": backgroundJobsWhenToUseWorkers,
	"core/api-contract": coreApiContract,
	"core/architecture": coreArchitecture,
	"core/cross-check": coreCrossCheck,
	"core/erd": coreErd,
	"core/release-plan": coreReleasePlan,
	"core/requirements": coreRequirements,
	"core/screen-flow": coreScreenFlow,
	"core/status-rules": coreStatusRules,
	"database/backups": databaseBackups,
	"database/connection-pool": databaseConnectionPool,
	"database/constraints": databaseConstraints,
	"database/data-access": databaseDataAccess,
	"database/indexes": databaseIndexes,
	"database/migrations": databaseMigrations,
	"database/pagination": databasePagination,
	"database/race-conditions": databaseRaceConditions,
	"database/reports": databaseReports,
	"database/search": databaseSearch,
	"database/soft-delete": databaseSoftDelete,
	"database/transactions": databaseTransactions,
	"deployment/ci-cd": deploymentCiCd,
	"deployment/docker": deploymentDocker,
	"deployment/domain-https": deploymentDomainHttps,
	"deployment/environments": deploymentEnvironments,
	"deployment/go-live": deploymentGoLive,
	"deployment/hosting": deploymentHosting,
	"deployment/incidents": deploymentIncidents,
	"deployment/logging": deploymentLogging,
	"deployment/monitoring": deploymentMonitoring,
	"email-notifications/deliverability": emailNotificationsDeliverability,
	"email-notifications/email-providers": emailNotificationsEmailProviders,
	"email-notifications/email-templates": emailNotificationsEmailTemplates,
	"email-notifications/message-list": emailNotificationsMessageList,
	"email-notifications/notifications": emailNotificationsNotifications,
	"email-notifications/queued-emails": emailNotificationsQueuedEmails,
	"file-storage/file-plan": fileStorageFilePlan,
	"file-storage/images": fileStorageImages,
	"file-storage/object-storage": fileStorageObjectStorage,
	"file-storage/secure-uploads": fileStorageSecureUploads,
	"file-storage/signed-urls": fileStorageSignedUrls,
	"frontend/accessibility": frontendAccessibility,
	"frontend/api-client": frontendApiClient,
	"frontend/component-structure": frontendComponentStructure,
	"frontend/forms": frontendForms,
	"frontend/javascript-size": frontendJavascriptSize,
	"frontend/loading-error-states": frontendLoadingErrorStates,
	"frontend/rendering": frontendRendering,
	"frontend/seo-sharing": frontendSeoSharing,
	"frontend/state": frontendState,
	"mobile/app-updates": mobileAppUpdates,
	"mobile/build-signing": mobileBuildSigning,
	"mobile/choose-app": mobileChooseApp,
	"mobile/deep-links": mobileDeepLinks,
	"mobile/device-testing": mobileDeviceTesting,
	"mobile/login": mobileLogin,
	"mobile/offline": mobileOffline,
	"mobile/permissions": mobilePermissions,
	"mobile/plan": mobilePlan,
	"mobile/push-notifications": mobilePushNotifications,
	"mobile/screens": mobileScreens,
	"mobile/store-release": mobileStoreRelease,
	"payments/payment-flow": paymentsPaymentFlow,
	"payments/payment-methods": paymentsPaymentMethods,
	"payments/reconciliation": paymentsReconciliation,
	"payments/refunds": paymentsRefunds,
	"payments/seller-balance": paymentsSellerBalance,
	"payments/subscriptions": paymentsSubscriptions,
	"performance/cache-invalidation": performanceCacheInvalidation,
	"performance/cdn": performanceCdn,
	"performance/measure-first": performanceMeasureFirst,
	"performance/n-plus-1": performanceNPlus1,
	"performance/redis": performanceRedis,
	"performance/when-to-cache": performanceWhenToCache,
	"security/cors": securityCors,
	"security/csrf": securityCsrf,
	"security/dependencies": securityDependencies,
	"security/input-validation": securityInputValidation,
	"security/password-hashing": securityPasswordHashing,
	"security/personal-data": securityPersonalData,
	"security/rate-limiting": securityRateLimiting,
	"security/secrets": securitySecrets,
	"security/security-headers": securitySecurityHeaders,
	"security/sql-injection": securitySqlInjection,
	"security/ssrf": securitySsrf,
	"security/threat-map": securityThreatMap,
	"security/xss": securityXss,
	"testing/e2e": testingE2e,
	"testing/integration": testingIntegration,
	"testing/test-data": testingTestData,
	"testing/test-plan": testingTestPlan,
	"testing/unit": testingUnit,
	"testing/what-to-test": testingWhatToTest,
	"ui/component-library": uiComponentLibrary,
	"ui/design-tokens": uiDesignTokens,
	"ui/layout": uiLayout,
	"ui/tables-lists": uiTablesLists,
	"ui/ui-text": uiUiText,
	"ui/visual-hierarchy": uiVisualHierarchy,
};
