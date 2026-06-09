import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { bucketsDescription } from './resources/buckets';

export class Runscope implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'runscope',
		name: 'N8nDevRunscope',
		icon: { light: 'file:./runscope.png', dark: 'file:./runscope.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Manage Runscope programmatically.',
		defaults: { name: 'runscope' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevRunscopeApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Account",
					"value": "Account",
					"description": ""
				},
				{
					"name": "Buckets",
					"value": "Buckets",
					"description": ""
				}
			],
			"default": ""
		},
		...accountDescription,
		...bucketsDescription
		],
	};
}
