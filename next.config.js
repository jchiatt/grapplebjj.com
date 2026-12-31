/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/youtube",
        destination: "https://www.youtube.com/@msgrappling",
        permanent: false,
      },
      // {
      //   source: "/trial",
      //   destination: "https://grapple.gymdesk.com/signup?membership_id=6824",
      //   permanent: false,
      // },
      {
        source: "/signup",
        destination: "/join",
        permanent: false,
      },
      // gjj.link short links and printed posters still use the old
      // /signup/v/<id> address; they are for newcomers, so send them to the trial.
      {
        source: "/signup/:path+",
        destination: "/trial",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
