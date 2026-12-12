import { useEffect, useState } from 'react'
import { Button } from '@tyalau/ui/Button'
import { Container } from '@tyalau/ui/Container'
import { Field } from '@tyalau/ui/Field'
import { Flex } from '@tyalau/ui/Flex'
import { IconButton } from '@tyalau/ui/IconButton'
import { Input } from '@tyalau/ui/Input'
import { InputGroup } from '@tyalau/ui/InputGroup'
import { Link } from '@tyalau/ui/Link'
import { Toaster, toast } from '@tyalau/ui/Toast'
import { getToken } from 'firebase/messaging'
import { ExternalLink, Info, Plus, Trash2 } from 'lucide-react'
import { useFieldArray, useForm } from 'react-hook-form'
import type { MessageForm, MessageType, NotificationMessage } from '@/types/notification'
import { messaging } from '@/lib/firebase'
import { useColorMode } from '@/hooks/useColorMode'
import useFcm from '@/hooks/useFcm'
import CopyButton from '@/components/CopyButton'
import Dialog from '@/components/Dialog'
import JsonSnippet from '@/components/JsonSnippet'
import RadioCard from '@/components/RadioCard'
import ColorModeButton from '@/containers/ColorModeButton'
import ToggleTip from './components/ToggleTip'

const App = () => {
  const [permission, setPermission] = useState<NotificationPermission>(
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'default'
  )
  const [isOpen, setIsOpen] = useState(permission === 'default')
  const [messageType, setMessageType] = useState<MessageType>('notification')
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid },
    setValue,
    watch,
    getValues,
    trigger,
  } = useForm<MessageForm>({
    defaultValues: {
      token: '',
      notification: {
        title: '',
      },
      data: [
        {
          key: '',
          value: '',
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'data',
  })

  const onSubmit = handleSubmit((data) => {
    const formatted = JSON.stringify(getMessagePayload(data), null, 2)
    navigator.clipboard.writeText(formatted)
    toast.success('Success!', {
      description: 'JSON payload copied to clipboard.',
      duration: 5000,
      closeButton: true,
    })
  })

  const { colorMode } = useColorMode()

  // React Hook Form's watch() cannot be memoized by React Compiler, which this app does not use
  // eslint-disable-next-line react-hooks/incompatible-library
  const formValues = watch()

  useFcm()

  useEffect(() => {
    if (permission === 'default') {
      setIsOpen(true)
      return
    }

    if (permission !== 'granted') return
    const generateToken = async () => {
      try {
        const token = await getToken(messaging, {
          vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
        })
        if (token) {
          setValue('token', token)
          toast.success('Registration token generated.', {
            description: 'Copy to clipboard?',
            duration: 5000,
            action: {
              label: 'Copy',
              onClick: () => {
                navigator.clipboard.writeText(token)
              },
            },
            closeButton: true,
          })
        } else {
          console.warn('No registration token available. Request permission to generate one.')
          throw new Error('No registration token available')
        }
      } catch (error) {
        console.error('Error when generating token: ', error)
        toast.error('Error', {
          description: 'Unable to generate registration token.',
          duration: 5000,
          closeButton: true,
        })
      }
    }
    generateToken()
  }, [permission])

  const requestNotificationPermission = async () => {
    try {
      const result = await Notification.requestPermission()
      setPermission(result)
      setIsOpen(false)
    } catch (error) {
      console.error('Error getting notification permission: ', error)
    }
  }

  const getMessagePayload = (formData: MessageForm) => {
    let message: { data?: unknown } | { notification?: NotificationMessage } = {}
    if (messageType === 'notification') {
      message = {
        notification: {
          title: formData.notification.title,
          body: formData.notification.body,
        },
      }
      if (formData.notification.body === '') {
        delete message.notification?.body
      }
    } else if (messageType === 'data') {
      message = {
        data: formData.data.reduce(
          (result, item) => {
            if (item.key !== '') {
              result[item.key] = item.value
            }
            return result
          },
          {} as Record<string, string>
        ),
      }
    }
    return {
      message: {
        token: formData.token,
        ...message,
      },
    }
  }

  const openApiExplorerUrl = () => {
    try {
      // unlikely to happen
      const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID
      if (!projectId) throw new Error('Missing FIREBASE_PROJECT_ID')

      const payload = getMessagePayload(formValues)
      if (!payload) throw new Error('Invalid message payload')

      const params = {
        parent: `projects/${projectId}`,
        resource: payload,
      }

      const encodedParams = encodeURIComponent(JSON.stringify(params))
      const url = `https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages/send?apix_params=${encodedParams}`

      window.open(url, '_blank')
    } catch (error) {
      console.error('Failed to open API Explorer:', error)
      toast.error('Failed to open API Explorer', {
        description: 'Please check your configuration.',
        duration: 5000,
        closeButton: true,
      })
    }
  }

  // get the latest error message for data fields
  const dataMessageError = Array.isArray(errors.data)
    ? errors.data.reverse().find((field) => field?.key?.message)?.key?.message
    : undefined
  const keyInvalid = Array.isArray(errors.data) && errors.data.some((f) => !!f?.key?.message)

  return (
    <>
      <Dialog
        open={isOpen}
        title="Enable Notification"
        body={<p>{"We'd like to send you notifications. Tap 'Enable' to continue."}</p>}
        footer={<Button onClick={requestNotificationPermission}>Enable</Button>}
      />
      <Toaster position="bottom-right" theme={colorMode} />
      <Container className="page">
        <Flex justify="between" align="center" className="page-header">
          <h1 className="page-title">Firebase Cloud Messaging Playground</h1>
          <ColorModeButton />
        </Flex>
        <form onSubmit={onSubmit}>
          <Flex direction="column" gap="md">
            <Flex direction="column" gap="sm">
              <Field label="Registration Token">
                <InputGroup end={<CopyButton value={formValues.token} />}>
                  <Input value={formValues.token} readOnly disabled={!formValues.token} />
                </InputGroup>
              </Field>
              <p className="error-text">
                {permission === 'denied'
                  ? 'Notification permission denied. Please enable it in your browser / device settings.'
                  : ' '}
              </p>
            </Flex>
            <RadioCard
              label="Message Type"
              labelAddon={
                <ToggleTip
                  icon={<Info />}
                  label="About message types"
                  side="right"
                  align="start"
                  content={
                    <p>
                      FCM offers a broad range of messaging options and capabilities.{' '}
                      <Link
                        href="https://firebase.google.com/docs/cloud-messaging/customize-messages/set-message-type"
                        underline="always"
                        isExternal
                      >
                        Read more
                      </Link>
                    </p>
                  }
                />
              }
              value={messageType}
              onValueChange={(value) => setMessageType(value as MessageType)}
              items={[
                {
                  value: 'notification',
                  title: 'Notification',
                  description: 'Handled by the FCM SDK automatically',
                },
                {
                  value: 'data',
                  title: 'Data',
                  description: 'Handled by the client app',
                },
              ]}
            />
            {messageType === 'notification' && (
              <>
                <Field label="Title" required error={errors.notification?.title?.message}>
                  <Input
                    {...register('notification.title', {
                      required: 'Title is required',
                      onChange: () => trigger('notification.title'),
                    })}
                  />
                </Field>
                <Field label="Body">
                  <Input {...register('notification.body')} />
                </Field>
              </>
            )}
            {messageType === 'data' && (
              <>
                <Flex direction="column" gap="sm">
                  <Flex justify="between" align="center">
                    <h2 className="section-title">Payload</h2>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        append({ key: '', value: '' })
                      }}
                    >
                      <Plus />
                      Key-Value Pair
                    </Button>
                  </Flex>
                  {fields.map((field, index) => {
                    return (
                      <Flex gap="sm" align="end" key={field.id}>
                        <Field label={index === 0 ? 'Key' : undefined} required className="field-grow">
                          <Input
                            aria-label={index === 0 ? undefined : `Key ${index + 1}`}
                            aria-invalid={keyInvalid || undefined}
                            {...register(`data.${index}.key`, {
                              required: 'Key is required.',
                              validate: (value) => {
                                const duplicated = getValues('data').find((f, i) => f.key === value && i !== index)
                                if (duplicated) {
                                  return 'Each key must be unique.'
                                }
                                return true
                              },
                              onChange: () => trigger('data'),
                            })}
                          />
                        </Field>
                        <Field label={index === 0 ? 'Value' : undefined} className="field-grow">
                          <Input
                            aria-label={index === 0 ? undefined : `Value ${index + 1}`}
                            {...register(`data.${index}.value`)}
                          />
                        </Field>
                        <IconButton
                          variant="outline"
                          aria-label={`Remove pair ${index + 1}`}
                          disabled={fields.length === 1}
                          onClick={() => {
                            remove(index)
                            trigger('data')
                          }}
                        >
                          <Trash2 />
                        </IconButton>
                      </Flex>
                    )
                  })}
                </Flex>
                {dataMessageError && <p className="error-text">{dataMessageError}</p>}
              </>
            )}

            <JsonSnippet code={getMessagePayload(formValues)} />
            <Flex gap="sm" className="form-actions">
              <Button type="submit">Copy</Button>
              <Button type="button" variant="outline" disabled={!isValid} onClick={openApiExplorerUrl}>
                Try in API Explorer
                <ExternalLink />
              </Button>
            </Flex>
          </Flex>
        </form>
      </Container>
    </>
  )
}

export default App
