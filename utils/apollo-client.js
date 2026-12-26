import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
const apiKey = process.env.CONTENTFUL_API_KEY;

const client = new ApolloClient({
  link: new HttpLink({
    uri: 'https://graphql.contentful.com/content/v1/spaces/qw7zjbw1afhw/environments/master',
    headers: {
      Authorization: 'Bearer ' + apiKey,
    },
  }),
  cache: new InMemoryCache(),
});

export default client;
