import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6391 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStoryIntake = defineObject({
  apiName: "StoryIntake",
  displayName: "Story Intake",
  pluralDisplayName: "Story Intakes",
  description: "A raw incoming story submission awaiting triage and sourcing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headline: str(),
    bodyDraft: str(),
    submittedAt: ts(),
    priorityLevel: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceVerification = defineObject({
  apiName: "SourceVerification",
  displayName: "Source Verification",
  pluralDisplayName: "Source Verifications",
  description: "A verification record tracking fact-checking and sourcing for a story.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    verificationStatus: str(),
    confidenceScore: dbl(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalSensitivityScreen = defineObject({
  apiName: "LegalSensitivityScreen",
  displayName: "Legal Sensitivity Screen",
  pluralDisplayName: "Legal Sensitivity Screens",
  description: "A screening record assessing legal risk and sensitivity of story content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskCategory: str(),
    screeningResult: str(),
    reviewerId: str(),
    screenedAt: ts(),
    isCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionRecord = defineObject({
  apiName: "DistributionRecord",
  displayName: "Distribution Record",
  pluralDisplayName: "Distribution Records",
  description: "A record of story distribution to a subscribing media outlet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outletName: str(),
    distributionChannel: str(),
    distributedAt: ts(),
    subscriberCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrectionRetraction = defineObject({
  apiName: "CorrectionRetraction",
  displayName: "Correction or Retraction",
  pluralDisplayName: "Correction or Retractions",
  description: "A record of a correction or retraction issued for a previously distributed story.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    correctionType: str(),
    reason: str(),
    issuedAt: ts(),
    affectedOutlets: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireDeskOperator = defineObject({
  apiName: "WireDeskOperator",
  displayName: "Wire Desk Operator",
  pluralDisplayName: "Wire Desk Operators",
  description: "An operator or editor responsible for managing the news wire desk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    role: str(),
    shiftStart: ts(),
    storiesHandled: int(),
    isOnDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStoryHasSourceVerification = defineLink({
  apiName: "storyHasSourceVerification",
  one: {
    object: objStoryIntake,
    metadata: {
      apiName: "sourceVerifications",
      displayName: "sourceVerifications",
      pluralDisplayName: "sourceVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceVerification,
    metadata: {
      apiName: "storyIntake",
      displayName: "storyIntake",
      pluralDisplayName: "storyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoryHasLegalScreen = defineLink({
  apiName: "storyHasLegalScreen",
  one: {
    object: objStoryIntake,
    metadata: {
      apiName: "legalScreens",
      displayName: "legalScreens",
      pluralDisplayName: "legalScreens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalSensitivityScreen,
    metadata: {
      apiName: "storyIntake",
      displayName: "storyIntake",
      pluralDisplayName: "storyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoryHasDistribution = defineLink({
  apiName: "storyHasDistribution",
  one: {
    object: objStoryIntake,
    metadata: {
      apiName: "distributions",
      displayName: "distributions",
      pluralDisplayName: "distributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionRecord,
    metadata: {
      apiName: "storyIntake",
      displayName: "storyIntake",
      pluralDisplayName: "storyIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDistributionHasCorrection = defineLink({
  apiName: "distributionHasCorrection",
  one: {
    object: objDistributionRecord,
    metadata: {
      apiName: "corrections",
      displayName: "corrections",
      pluralDisplayName: "corrections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorrectionRetraction,
    metadata: {
      apiName: "distributionRecord",
      displayName: "distributionRecord",
      pluralDisplayName: "distributionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesStory = defineLink({
  apiName: "operatorManagesStory",
  one: {
    object: objWireDeskOperator,
    metadata: {
      apiName: "managedStories",
      displayName: "managedStories",
      pluralDisplayName: "managedStories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoryIntake,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitStoryIntake = defineCreateObjectAction({
  objectType: objStoryIntake,
  apiName: "submit-story-intake",
  displayName: "Submit Story Intake",
  description: "Create a new story intake record from an incoming submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    headline: reqStr(),
    bodyDraft: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySource = defineCreateObjectAction({
  objectType: objSourceVerification,
  apiName: "verify-source",
  displayName: "Verify Source",
  description: "Mark a source verification record as verified or disputed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    verificationStatus: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenLegalSensitivity = defineCreateObjectAction({
  objectType: objLegalSensitivityScreen,
  apiName: "screen-legal-sensitivity",
  displayName: "Screen Legal Sensitivity",
  description: "Perform or update a legal sensitivity screening on a story.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskCategory: reqStr(),
    screeningResult: reqStr(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDistributeStory = defineCreateObjectAction({
  objectType: objDistributionRecord,
  apiName: "distribute-story",
  displayName: "Distribute Story",
  description: "Create a distribution record to push a cleared story to a subscribing outlet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outletName: reqStr(),
    distributionChannel: reqStr(),
    distributedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCorrection = defineCreateObjectAction({
  objectType: objCorrectionRetraction,
  apiName: "issue-correction",
  displayName: "Issue Correction",
  description: "Create a correction or retraction record for a previously distributed story.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    correctionType: reqStr(),
    reason: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignOperator = defineCreateObjectAction({
  objectType: objWireDeskOperator,
  apiName: "assign-operator",
  displayName: "Assign Operator",
  description: "Assign a wire desk operator to manage a story intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    role: reqStr(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
