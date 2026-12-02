import axios from 'axios'
import { useEffect, useState } from 'react'
type SingleJoke = {
  type: 'single',
  joke: string
}

type MultipartJoke = {
  type: 'twopart',
  setup: string,
  delivery: string
}

type Joke = SingleJoke | MultipartJoke

function JokeApiUseEffect() {
  const [joke, setJoke] = useState<Joke | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // This example demonstrates cancelling the request when the component is unmounted.
    const controller = new AbortController()

    axios.get<Joke>('https://v2.jokeapi.dev/joke/Any', { signal: controller.signal })
      .then((resp) => {
        setJoke(resp.data)
      })
      .catch((caughtError) => {
        // This example demonstrates showing an error message when the request fails.
        if (!axios.isCancel(caughtError)) {
          setError('Could not load a joke.')
        }
      })
      .finally(() => {
        setIsLoading(false)
      })

    return () => controller.abort()
  }, [])

  // This example demonstrates a loading state while the request is loading.
  if (isLoading) {
    return <p>Loading...</p>
  }

  // This example demonstrates the early returns pattern.
  if (error) {
    return <p role="alert">{error}</p>
  }

  if (!joke) {
    return <p>Loading...</p>
  }

  if (joke.type === 'single') {
    return <p>{joke.joke}</p>
  }

  return (
    <>
      <p>{joke.setup}</p>
      <p>{joke.delivery}</p>
    </>
  )
}

export default JokeApiUseEffect
