## _Pipelining Data from a Web Page_ <br />
When dealing with events, in order to get my hands dirty and understand how to build an application that collect analytics 
data from a web page, where each button clicked or an input field has been filled in or a mouse move has been done, to 
generates an event and this event be consumed by an API that has a Kafka broker attached and persisting these data to a 
AWS S3-like object storage, partitioned by hour through a Spark processing and having this data available through Hive SQL 
tables. 
<br />
This front-end application will be the baseline to generate the events to emulate a user surfing in a web page and collecting some data. Hopefully this
codebase can help someone to better understand how a pipeline is built based on analytics.

## _Table of contents_

- [_Overview_](#overview)
- [_Requirements_](#requirements)
- [_Project Structure_](#requirements)
- [_Howto Build and Run_](#requirements)
- [_Screenshot_](#screenshot)
- [_Links_](...)
- [_Built with_](#built-with)
- [_Code Snippet_](#requirements)
- [_Continued development_](#continued-development)
- [_Useful resources_](#useful-resources)
- [_Author_](#requirements)
- [_Portfolio_](#requirements)

## _Overview_

<br />

## _Requirements_
There are some specific requirements to be met, such as authentication and authorization, data persistence, 
paginated data recovery, authenticated access to endpoints and some other requirements.<br />
<br />
The app has been coded using ReactJS, TypeScript, Axios, Docker, Nginx and is hosted in an AWS EC2 instance with secure access provided
by a NGINX SSL proxy reverse and being live soon at <a href="https://pipeline.ferreiras.dev.br" target="_blank">Pipeline</a> <br />
<br />

<hr />

## _Project Structure_
  - src
    - index.html
    - node_modules
    - package.json
    - public
    - README.md
    - tailwind.config.cjs
    - tsconfig.app.json
    - tsconfig.json
    - tsconfig.node.json
    - vite.config.ts
    - yarn.lock
-

## _Howto Build and Run_

  ```

yarn dev --host localhost --port 8000
  
yarn build

```

## _Screenshot_

[![](./pipeline-ui.png)]()

## _Links_

- Live Site URL: <a href="https://pipeine.ferreiras.dev.br" target="_blank">Pipeline</a>

## _Built with_

[![My Skills](https://skillicons.dev/icons?i=react,typescript,css,html,docker,redhat,aws,vscode,git,github,)](https://skillicons.dev)

## _Code Snippet_

```javascript
/**
 *
 * @author ricardo@ferreiras.dev.br
 * @version 1.1.0
 * @since 1.0
 *
 */
    try {
      const response = await axios.post('http://localhost:9757/api/v2/click-events', event);
      if (response.status === 200) {
        Swal.fire({
          title: 'Success!',
          background: "#ffffff",
          text: 'Data sent!',
          icon: 'success',
          confirmButtonColor: "#0e55f0",
          showCancelButton: false,
          confirmButtonText: `OK!`,
          footer: `Event "${buttonId}" sent successfully!`

        });

        console.log(event);
        resetForm();
      } else {
        setFeedback(`Failed to send event "${buttonId}".`);
      }
    } catch (error) {

      Swal.fire({
        title: 'Error!',
        background: "#ffffff",
        text: 'Error sending data!',
        icon: 'error',
        confirmButtonColor: "#000",
        showCancelButton: false,
        confirmButtonText: `OK!`,
        footer: `Error sending event "${buttonId}".`

      });
      console.error(`Error sending ${buttonId} event:`, error);
      setFeedback(`Error sending event "${buttonId}".`);
    } finally {
      setLoading(false);
    }
  };
 ``` 
Outcome...
``` json
{
        "topic": "click-events",
        "partition": 0,
        "offset": 29,
        "timestamp": 1749676029658,
        "key": null,
        "value": {
        "countryCode": "BR",
        "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
        "formData": {
        "username": "guacadmin",
        "email": "rnhc1000@gmail.com",
        "address": "Rua Lisboa, 757",
        "country": "BR"
        },
        "city": "New City",
        "longitude": 49.4762,
        "timestamp": "2025-06-11T21:07:09.392Z",
        "latitude": 6.5238,
        "referer": "http://192.168.0.18:8000/pages",
        "region": "MA",
        "clientIp": "192.168.0.16",
        "buttonId": "loginButton",
        "cookieData": {
        "user-id": "5bff99ec-4b5a-474d-818c-41a33874c89f",
        "session-id": "",
        "source": "landing-page"
        }
        },
        "headers": "{}"
        }
``` 

## _Continued development_

- Unit Tests - TBD
- Subscriber Authentication - TBD
- Spring JWT-OAuth2 - TBD

### _Useful resources_

- [https://react.dev] Awesome Java framework!.
- [https://developer.mozilla.org/en-US/] The web doc source of truth.

## _Author_
<a href="mailto:ricardo@ferreiras.dev.br">Ricardo Ferreira</a>

## - _Portfolio_
<a href="https://www.ferreiras.dev.br" target="_blank">My Portfolio...</a>

