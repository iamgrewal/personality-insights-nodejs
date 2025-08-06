/**
 * Copyright 2020 IBM Corp. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

const axios = require('axios');

const HUGGINGFACE_API_URL = 'https://ebejvbjvhwunca2k.us-east-1.aws.endpoints.huggingface.cloud';
const HUGGINGFACE_API_KEY = process.env.HUGGINGFACE_API_KEY;

function getProfile(text) {
  return axios.post(
    HUGGINGFACE_API_URL,
    { inputs: text },
    {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json'
      },
    }
  ).then(response => response.data);
}

module.exports = {
  getProfile,
};
