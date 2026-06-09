import type { INodeProperties } from 'n8n-workflow';

export const bucketsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					]
				}
			},
			"options": [
				{
					"name": "GET Buckets",
					"value": "GET Buckets",
					"action": "Returns a list of buckets.",
					"description": "Returns a list of buckets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/buckets"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /buckets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"GET Buckets"
					]
				}
			}
		},
];
