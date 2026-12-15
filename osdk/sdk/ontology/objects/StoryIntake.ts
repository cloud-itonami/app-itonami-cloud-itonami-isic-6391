import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceVerification } from './SourceVerification.js';
import type { LegalSensitivityScreen } from './LegalSensitivityScreen.js';
import type { DistributionRecord } from './DistributionRecord.js';
import type { WireDeskOperator } from './WireDeskOperator.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace StoryIntake {
  export type PropertyKeys =
    | 'bodyDraft'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'headline'
    | 'isUrgent'
    | 'priorityLevel'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly distributions: DistributionRecord.ObjectSet;
    readonly legalScreens: LegalSensitivityScreen.ObjectSet;
    readonly operator: $SingleLinkAccessor<WireDeskOperator>;
    readonly sourceVerifications: SourceVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyDraft'
     */
    readonly bodyDraft: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Headline'
     */
    readonly headline: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsUrgent'
     */
    readonly isUrgent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PriorityLevel'
     */
    readonly priorityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StoryIntake, StoryIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StoryIntake.Props = keyof StoryIntake.Props,
  > = $Osdk.Instance<StoryIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StoryIntake.Props = keyof StoryIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StoryIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StoryIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StoryIntake.ObjectSet;
    props: StoryIntake.Props;
    linksType: StoryIntake.Links;
    strictProps: StoryIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'StoryIntake';
    description: 'A raw incoming story submission awaiting triage and sourcing.';
    displayName: 'Story Intake';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      distributions: $ObjectMetadata.Link<DistributionRecord, true>;
      legalScreens: $ObjectMetadata.Link<LegalSensitivityScreen, true>;
      operator: $ObjectMetadata.Link<WireDeskOperator, false>;
      sourceVerifications: $ObjectMetadata.Link<SourceVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyDraft'
       */
      bodyDraft: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Headline'
       */
      headline: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsUrgent'
       */
      isUrgent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PriorityLevel'
       */
      priorityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.StoryIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const StoryIntake = {
  type: 'object',
  apiName: 'StoryIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StoryIntake',
  },
} satisfies StoryIntake & { internalDoNotUseMetadata: { rid: string } } as StoryIntake;
