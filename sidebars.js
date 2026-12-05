// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Get started',
      items: ['intro', 'installation/installation', 'basic_integration', 'learning_path', 'registration'],
    },
    {
      type: 'category',
      label: 'Build integrations',
      items: [
        'workflows/workflows',
        {
          type: 'category',
          label: 'Model records and files',
          items: ['data/document_types', 'data/file_types'],
        },
        {
          type: 'category',
          label: 'Transform data',
          items: [
            'transformations/transformations',
            'transformations/parsers',
            'transformations/converters',
            'transformations/templates',
            'transformations/updaters',
          ],
        },
        {
          type: 'category',
          label: 'Run workflows',
          items: [
            'workflows/flows',
            'workflows/import_flows',
            'workflows/converter_flows',
            'workflows/export_flows',
            'workflows/data_events',
            'workflows/hooks',
            'workflows/schedulers',
            'workflows/notification_flows',
          ],
        },
        {
          type: 'category',
          label: 'Connect external services',
          items: [
            'gateway/gateway',
            'gateway/connection',
            'gateway/resource_paths',
            'gateway/api_specs',
            'gateway/email_channels',
            'gateway/smtp_providers',
            'security/authorization',
            'security/authorization_definition',
            'security/authorization_clients',
            'security/authorization_providers',
          ],
        },
        {
          type: 'category',
          label: 'Extend flows with code',
          items: ['compute/algorithms', 'compute/snippets', 'compute/applications', 'compute/isolated_ruby'],
        },
        {
          type: 'category',
          label: 'Package and reuse integrations',
          items: ['integrations/collections', 'integrations/shared_collections', 'integrations/connector_factory'],
        },
        {
          type: 'category',
          label: 'Generate connectors with Connector Factory',
          items: [
            'connector_factory/connector_factory',
            'connector_factory/creating_a_new_connector_app',
            'connector_factory/understanding_the_connector_app_elements',
            'connector_factory/detailing_and_editing_the_connector_app_elements',
            'connector_factory/incoming_webhooks',
            'connector_factory/understanding_the_incoming_webhooks_elements',
            'connector_factory/recipes',
            'connector_factory/creating_a_new_recipe',
            'connector_factory/understanding_the_recipe_elements',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Operate Cenit',
      items: [
        'monitors/troubleshoot',
        'monitors/monitors',
        'monitors/tasks',
        'monitors/system_notifications',
        'monitors/traces',
        'monitors/storage',
        'administration/tenants',
        'administration/administration',
        'configuration/configuration',
        'installation/alternative',
      ],
    },
    {
      type: 'category',
      label: 'Understand Cenit',
      items: [
        'platform_model',
        'data/data',
        'compute/compute',
        'integrations/integrations',
        'security/security',
        'security/authorization_concepts',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      items: ['gateway/api_v3', 'generic/generic_action_form', 'generic/generic_menu_options_', 'terms'],
    },
  ],
};
