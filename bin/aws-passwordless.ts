#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { CognitoPasswordlessStack } from '../lib/aws-passwordless-stack';

const app = new cdk.App();
new CognitoPasswordlessStack(app, 'CognitoPasswordlessStack', {
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION 
  },
});