import React from 'react'
import { Box } from '@chakra-ui/react'
import { AuthEvents } from '@/components/LoginComponent/LoginComponent'

type TestStepListProps = {
    testStepList: AuthEvents[]
    setStepModal: (item: AuthEvents) => void
    isLogin: boolean
    setIsSubscribeCheck: (value: boolean) => void
    setSuccess: (value: boolean) => void
}

const TestStepList: React.FC<TestStepListProps> = ({
    testStepList,
    setStepModal,
    isLogin,
    setIsSubscribeCheck,
    setSuccess,
}) => {
    return (
        <Box
            minW={200}
            position={'absolute'}
            top={0}
            left={0}
            zIndex={2000}
            gap={20}
        >
            {testStepList.map((item) => (
                <div
                    key={item}
                    onClick={() => setStepModal(item)}
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        margin: 10,
                        cursor: 'pointer',
                        border: '1px solid black',
                        padding: 10,
                    }}
                >
                    {item}
                    {item === AuthEvents.Result && (
                        <div
                            style={{
                                display: 'flex',
                                width: 150,
                                justifyContent: 'center',
                                gap: 10,
                                marginLeft: 10,
                            }}
                        >
                            {isLogin ? (
                                <>
                                    <span
                                        style={{
                                            color: 'green',
                                            cursor: 'pointer',
                                        }}
                                        onClick={() =>
                                            setIsSubscribeCheck(true)
                                        }
                                    >
                                        Subscribe
                                    </span>

                                    <span
                                        style={{
                                            color: 'red',
                                            cursor: 'pointer',
                                        }}
                                        onClick={() =>
                                            setIsSubscribeCheck(false)
                                        }
                                    >
                                        No subscribe
                                    </span>
                                </>
                            ) : (
                                <>
                                    <span
                                        style={{
                                            color: 'green',
                                            cursor: 'pointer',
                                        }}
                                        onClick={() => setSuccess(true)}
                                    >
                                        Success
                                    </span>
                                    <span
                                        style={{
                                            color: 'red',
                                            cursor: 'pointer',
                                        }}
                                        onClick={() => setSuccess(false)}
                                    >
                                        Failed
                                    </span>
                                </>
                            )}
                        </div>
                    )}
                </div>
            ))}
        </Box>
    )
}

export default TestStepList
