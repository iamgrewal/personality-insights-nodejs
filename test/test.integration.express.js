/**
 * Copyright 2015-2020 IBM Corp. All Rights Reserved.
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

const path = require('path');
// load default variables for testing
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const request = require('supertest');
const fs = require('fs');

const app = require('../app');
const filePath = path.join(__dirname, '..', '/public/data/text/sample1.txt');
const sampleText = fs.readFileSync(filePath, 'utf-8');

if (!process.env.HUGGINGFACE_API_KEY) {
  return;
}

describe('integration-express', function() {
  this.timeout(20000);

  it('Generate profile from valid text', (done) => {
    request(app).post('/api/profile/text')
      .type('form')
      .send({
        text: sampleText,
      })
      .expect(200)
      .end(function(err, res) {
        if (err) {
          return done(err);
        }
        // check that the response has the big 5 traits
        res.body[0].forEach(trait => {
          if (!['agreeableness', 'openness', 'conscientiousness', 'extraversion', 'neuroticism'].includes(trait.label)) {
            throw new Error('Invalid trait in response');
          }
        });
        done();
      });
  });

  it('Generate profile from static tweets', () =>
    request(app).post('/api/profile/twitter')
      .type('form')
      .send({
        userId: 'Oprah',
      }).expect(200)
  );
});
